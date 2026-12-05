import path from 'node:path';
import { createBookingStore, getLondonNow } from './bookingStore.mjs';

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 100_000) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

export function createBookingMiddleware(rootDir) {
  const dbPath = path.join(rootDir, 'data', 'restyle-bookings.sqlite');
  const store = createBookingStore(dbPath);

  return async function bookingMiddleware(req, res, next) {
    const urlStr = req.url || '';
    if (!urlStr.startsWith('/api/')) return next();

    const parsed = new URL(urlStr, 'http://127.0.0.1');
    const pathname = parsed.pathname;

    try {
      if (req.method === 'GET' && pathname === '/api/booking/config') {
        return sendJson(res, 200, store.getConfig());
      }

      if (req.method === 'GET' && pathname === '/api/booking/availability') {
        const serviceId = parsed.searchParams.get('serviceId') || '';
        const barberId = parsed.searchParams.get('barberId') || 'any';
        const date = parsed.searchParams.get('date') || getLondonNow().dateStr;
        const result = store.getAvailabilityForDate(serviceId, barberId, date);
        const nextAvailable = store.findNextAvailableDate(serviceId, barberId, getLondonNow().dateStr);
        return sendJson(res, 200, { ...result, nextAvailable });
      }

      if (req.method === 'POST' && pathname === '/api/booking/reservations') {
        const body = await readJsonBody(req);
        const result = store.createReservation(body);
        return sendJson(res, result.status, result.body);
      }

      const manageMatch = /^\/api\/booking\/manage\/([a-f0-9]+)$/.exec(pathname);
      if (req.method === 'POST' && manageMatch) {
        const body = await readJsonBody(req);
        if (body.action === 'cancel') {
          const result = store.cancelByToken(manageMatch[1]);
          return sendJson(res, result.status, result.body);
        }
        return sendJson(res, 400, { error: 'Unsupported action.' });
      }

      if (req.method === 'POST' && pathname === '/api/staff/login') {
        const body = await readJsonBody(req);
        const result = store.staffLogin(body.pin);
        return sendJson(res, result.status, result.body);
      }

      if (pathname.startsWith('/api/staff/')) {
        const auth = String(req.headers.authorization || '');
        const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
        if (!store.verifyStaffToken(token)) {
          return sendJson(res, 401, { error: 'Staff sign-in required.' });
        }

        if (req.method === 'GET' && pathname === '/api/staff/diary') {
          const date = parsed.searchParams.get('date') || getLondonNow().dateStr;
          return sendJson(res, 200, store.getStaffDiary(date));
        }

        if (req.method === 'POST' && pathname === '/api/staff/blocks') {
          const body = await readJsonBody(req);
          const result = store.createStaffBlock(body);
          return sendJson(res, result.status, result.body);
        }

        const blockDelMatch = /^\/api\/staff\/blocks\/(\d+)$/.exec(pathname);
        if (req.method === 'DELETE' && blockDelMatch) {
          const result = store.deleteStaffBlock(blockDelMatch[1]);
          return sendJson(res, result.status, result.body);
        }

        const apptPatchMatch = /^\/api\/staff\/appointments\/(\d+)$/.exec(pathname);
        if (req.method === 'PATCH' && apptPatchMatch) {
          const body = await readJsonBody(req);
          const result = store.updateAppointmentStatus(apptPatchMatch[1], body.status);
          return sendJson(res, result.status, result.body);
        }
      }

      return sendJson(res, 404, { error: 'API route not found.' });
    } catch (err) {
      return sendJson(res, 500, { error: err?.message || 'Unexpected server error.' });
    }
  };
}

export function restyleBookingPlugin() {
  return {
    name: 'restyle-booking-api',
    configureServer(server) {
      server.middlewares.use(createBookingMiddleware(server.config.root));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createBookingMiddleware(server.config.root));
    },
  };
}
