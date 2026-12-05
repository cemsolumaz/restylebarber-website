import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export const TIMEZONE = 'Europe/London';
export const SLOT_STEP_MIN = 15;
export const BUFFER_MIN = 5;

/**
 * Local demo fixtures — kept strictly separate from live verified business data.
 * In production, replace with verified owner-supplied services, barbers and hours.
 */
export const DEMO_SERVICES = [
  {
    id: 'classic-cut',
    name: 'Classic Haircut',
    description: 'Scissor and clipper work shaped to your natural growth pattern, finished with a clean neckline.',
    durationMin: 30,
    pricePounds: 24,
    active: true,
    eligibleBarbers: ['barber-sam', 'barber-theo'],
  },
  {
    id: 'skin-fade',
    name: 'Skin Fade',
    description: 'Seamless blend down to bare skin around the sides and back, balanced with textured length on top.',
    durationMin: 40,
    pricePounds: 28,
    active: true,
    eligibleBarbers: ['barber-sam', 'barber-theo'],
  },
  {
    id: 'taper-fade',
    name: 'Taper Fade',
    description: 'Clean graduation around the temples and nape while preserving natural fullness through the sides.',
    durationMin: 35,
    pricePounds: 26,
    active: true,
    eligibleBarbers: ['barber-sam', 'barber-theo'],
  },
  {
    id: 'scissor-restyle',
    name: 'Scissor Cut & Restyle',
    description: 'Full consultation and all-scissor tailoring for longer shapes, side partings or a new silhouette.',
    durationMin: 45,
    pricePounds: 32,
    active: true,
    eligibleBarbers: ['barber-sam'],
  },
  {
    id: 'beard-trim',
    name: 'Beard Trim & Line-Up',
    description: 'Structured length balance, crisp cheek and necklines, and conditioning finish.',
    durationMin: 20,
    pricePounds: 15,
    active: true,
    eligibleBarbers: ['barber-sam', 'barber-theo'],
  },
  {
    id: 'cut-and-beard',
    name: 'Haircut & Beard Trim',
    description: 'Any haircut or fade paired with full beard shaping in one unhurried appointment.',
    durationMin: 50,
    pricePounds: 36,
    active: true,
    eligibleBarbers: ['barber-sam', 'barber-theo'],
  },
];

export const DEMO_BARBERS = [
  {
    id: 'barber-sam',
    name: 'Sam (Demo barber)',
    specialties: ['Scissor cuts', 'Tapers', 'Skin fades'],
    breaks: [{ startMin: 13 * 60, endMin: 13 * 60 + 30 }],
  },
  {
    id: 'barber-theo',
    name: 'Theo (Demo barber)',
    specialties: ['Skin fades', 'Curly tapers', 'Beards'],
    breaks: [{ startMin: 13 * 60 + 30, endMin: 14 * 60 }],
  },
];

// 0 = Sunday ... 6 = Saturday
export const DEMO_WORKING_HOURS = {
  0: null, // Sunday closed
  1: { startMin: 9 * 60, endMin: 18 * 60 },
  2: { startMin: 9 * 60, endMin: 18 * 60 },
  3: { startMin: 9 * 60, endMin: 18 * 60 },
  4: { startMin: 9 * 60, endMin: 19 * 60 },
  5: { startMin: 9 * 60, endMin: 18 * 60 },
  6: { startMin: 8 * 60 + 30, endMin: 16 * 60 + 30 },
};

export const DEMO_CLOSURES = new Set([]); // e.g. '2026-12-25'

export function getLondonNow() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const dateStr = `${map.year}-${map.month}-${map.day}`;
  const minutes = Number(map.hour) * 60 + Number(map.minute);
  return { dateStr, minutes };
}

export function addDaysToDateStr(dateStr, days) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export function getDayOfWeek(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function formatMinutesToUkTime(totalMin) {
  const h24 = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const suffix = h24 >= 12 ? 'pm' : 'am';
  const h12 = h24 % 12 || 12;
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function formatMinutesTo24h(totalMin) {
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function parseTimeToMinutes(timeStr) {
  if (typeof timeStr !== 'string') return null;
  const trimmed = timeStr.trim();
  const match24 = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
  if (match24) {
    const h = Number(match24[1]);
    const m = Number(match24[2]);
    if (h >= 0 && h <= 23 && m >= 0 && m <= 59) return h * 60 + m;
  }
  return null;
}

export function createBookingStore(dbPath) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA busy_timeout = 5000;');
  db.exec('PRAGMA journal_mode = WAL;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference TEXT NOT NULL UNIQUE,
      manage_token TEXT NOT NULL UNIQUE,
      idempotency_key TEXT UNIQUE,
      service_id TEXT NOT NULL,
      barber_id TEXT NOT NULL,
      date TEXT NOT NULL,
      start_min INTEGER NOT NULL,
      end_min INTEGER NOT NULL,
      buffer_end_min INTEGER NOT NULL,
      duration_min INTEGER NOT NULL,
      price_pounds REAL NOT NULL,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      customer_email TEXT,
      style_id TEXT,
      status TEXT NOT NULL DEFAULT 'confirmed',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_appointments_barber_date
      ON appointments (barber_id, date, status);

    CREATE TABLE IF NOT EXISTS blocks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      barber_id TEXT NOT NULL,
      date TEXT NOT NULL,
      start_min INTEGER NOT NULL,
      end_min INTEGER NOT NULL,
      reason TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS staff_sessions (
      token TEXT PRIMARY KEY,
      expires_at INTEGER NOT NULL
    );
  `);

  function getService(serviceId) {
    return DEMO_SERVICES.find((s) => s.id === serviceId && s.active) || null;
  }

  function getEligibleBarbers(service, requestedBarberId) {
    const eligible = DEMO_BARBERS.filter((b) => service.eligibleBarbers.includes(b.id));
    if (!requestedBarberId || requestedBarberId === 'any') return eligible;
    return eligible.filter((b) => b.id === requestedBarberId);
  }

  function getBusyIntervalsForBarber(barberId, dateStr, excludeAppointmentId = null) {
    const barber = DEMO_BARBERS.find((b) => b.id === barberId);
    const intervals = [...(barber?.breaks || [])];

    const appts = db
      .prepare(
        `SELECT id, start_min, buffer_end_min FROM appointments
         WHERE barber_id = ? AND date = ? AND status = 'confirmed'`
      )
      .all(barberId, dateStr);

    for (const a of appts) {
      if (excludeAppointmentId && a.id === excludeAppointmentId) continue;
      intervals.push({ startMin: a.start_min, endMin: a.buffer_end_min });
    }

    const blocks = db
      .prepare(`SELECT start_min, end_min FROM blocks WHERE barber_id = ? AND date = ?`)
      .all(barberId, dateStr);

    for (const bl of blocks) {
      intervals.push({ startMin: bl.start_min, endMin: bl.end_min });
    }

    return intervals;
  }

  function isIntervalFree(intervals, startMin, endMin) {
    return !intervals.some((iv) => startMin < iv.endMin && endMin > iv.startMin);
  }

  function getAvailabilityForDate(serviceId, barberId, dateStr, excludeAppointmentId = null) {
    const service = getService(serviceId);
    if (!service) return { error: 'Service not found', slots: [] };

    if (DEMO_CLOSURES.has(dateStr)) {
      return { date: dateStr, closed: true, slots: [] };
    }

    const dow = getDayOfWeek(dateStr);
    const hours = DEMO_WORKING_HOURS[dow];
    if (!hours) {
      return { date: dateStr, closed: true, slots: [] };
    }

    const eligibleBarbers = getEligibleBarbers(service, barberId);
    if (!eligibleBarbers.length) {
      return { date: dateStr, closed: false, slots: [] };
    }

    const londonNow = getLondonNow();
    if (dateStr < londonNow.dateStr) {
      return { date: dateStr, closed: false, slots: [] };
    }

    const minStartToday = dateStr === londonNow.dateStr ? londonNow.minutes + 15 : hours.startMin;
    const busyByBarber = new Map(
      eligibleBarbers.map((b) => [
        b.id,
        getBusyIntervalsForBarber(b.id, dateStr, excludeAppointmentId),
      ])
    );

    const slots = [];
    for (
      let startMin = hours.startMin;
      startMin + service.durationMin <= hours.endMin;
      startMin += SLOT_STEP_MIN
    ) {
      if (startMin < minStartToday) continue;
      const bufferedEnd = Math.min(hours.endMin, startMin + service.durationMin + BUFFER_MIN);

      const freeBarbers = eligibleBarbers.filter((b) =>
        isIntervalFree(busyByBarber.get(b.id), startMin, bufferedEnd)
      );

      if (freeBarbers.length > 0) {
        slots.push({
          time24: formatMinutesTo24h(startMin),
          label: formatMinutesToUkTime(startMin),
          startMin,
          availableBarberIds: freeBarbers.map((b) => b.id),
        });
      }
    }

    return { date: dateStr, closed: false, slots };
  }

  function findNextAvailableDate(serviceId, barberId, fromDateStr) {
    for (let offset = 0; offset < 21; offset += 1) {
      const candidate = addDaysToDateStr(fromDateStr, offset);
      const res = getAvailabilityForDate(serviceId, barberId, candidate);
      if (res.slots.length > 0) {
        return { date: candidate, firstSlot: res.slots[0] };
      }
    }
    return null;
  }

  function createReservation(payload) {
    const {
      idempotencyKey,
      serviceId,
      barberId = 'any',
      date,
      startTime,
      customerName,
      customerPhone,
      customerEmail = '',
      styleId = '',
    } = payload || {};

    const service = getService(serviceId);
    if (!service) return { status: 400, body: { error: 'Please select a valid service.' } };

    const startMin = parseTimeToMinutes(startTime);
    if (startMin === null) {
      return { status: 400, body: { error: 'Please select a valid appointment time.' } };
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || ''))) {
      return { status: 400, body: { error: 'Please select a valid date.' } };
    }

    const cleanName = String(customerName || '').trim();
    const cleanPhone = String(customerPhone || '').trim();
    const cleanEmail = String(customerEmail || '').trim();

    if (cleanName.length < 2) {
      return { status: 400, body: { error: 'Please enter your name.' } };
    }
    if (cleanPhone.replace(/[^+\d]/g, '').length < 7) {
      return { status: 400, body: { error: 'Please enter a valid UK or mobile phone number.' } };
    }

    const eligibleBarbers = getEligibleBarbers(service, barberId);
    if (!eligibleBarbers.length) {
      return { status: 400, body: { error: 'Selected barber is not available for this service.' } };
    }

    const dow = getDayOfWeek(date);
    const hours = DEMO_WORKING_HOURS[dow];
    if (!hours || DEMO_CLOSURES.has(date)) {
      return { status: 409, body: { error: 'The shop is closed on this date.', alternatives: [] } };
    }

    const endMin = startMin + service.durationMin;
    if (startMin < hours.startMin || endMin > hours.endMin) {
      return {
        status: 400,
        body: { error: 'Selected time falls outside opening hours.' },
      };
    }

    const bufferEndMin = Math.min(hours.endMin, endMin + BUFFER_MIN);

    db.exec('BEGIN IMMEDIATE');
    try {
      // Idempotency check prevents duplicate reservations on double-tap or retry
      if (idempotencyKey) {
        const existing = db
          .prepare('SELECT * FROM appointments WHERE idempotency_key = ?')
          .get(String(idempotencyKey));
        if (existing) {
          db.exec('COMMIT');
          return {
            status: 200,
            body: { reservation: formatReservationRow(existing), deduplicated: true },
          };
        }
      }

      // Find first eligible barber with no overlapping booking/block/break
      let assignedBarber = null;
      for (const candidate of eligibleBarbers) {
        const intervals = getBusyIntervalsForBarber(candidate.id, date);
        if (isIntervalFree(intervals, startMin, bufferEndMin)) {
          assignedBarber = candidate;
          break;
        }
      }

      if (!assignedBarber) {
        db.exec('ROLLBACK');
        const sameDay = getAvailabilityForDate(serviceId, barberId, date);
        const alternatives = sameDay.slots
          .sort((a, b) => Math.abs(a.startMin - startMin) - Math.abs(b.startMin - startMin))
          .slice(0, 4);
        return {
          status: 409,
          body: {
            code: 'SLOT_TAKEN',
            error:
              'That slot was just taken. Your details have been kept — please choose one of the nearest available times.',
            alternatives,
          },
        };
      }

      const reference = `RS-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      const manageToken = crypto.randomBytes(18).toString('hex');
      const createdAt = new Date().toISOString();

      const insert = db.prepare(`
        INSERT INTO appointments (
          reference, manage_token, idempotency_key, service_id, barber_id,
          date, start_min, end_min, buffer_end_min, duration_min, price_pounds,
          customer_name, customer_phone, customer_email, style_id, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?)
      `);

      insert.run(
        reference,
        manageToken,
        idempotencyKey ? String(idempotencyKey) : null,
        service.id,
        assignedBarber.id,
        date,
        startMin,
        endMin,
        bufferEndMin,
        service.durationMin,
        service.pricePounds,
        cleanName,
        cleanPhone,
        cleanEmail || null,
        styleId ? String(styleId).trim() : null,
        createdAt
      );

      const saved = db.prepare('SELECT * FROM appointments WHERE reference = ?').get(reference);
      db.exec('COMMIT');

      return {
        status: 201,
        body: {
          reservation: formatReservationRow(saved),
          emailNotice:
            'Demo mode: confirmation emails are disabled locally. Keep your booking reference safe.',
        },
      };
    } catch (err) {
      try {
        db.exec('ROLLBACK');
      } catch {
        // ignore rollback error if already rolled back
      }
      throw err;
    }
  }

  function formatReservationRow(row) {
    const service = DEMO_SERVICES.find((s) => s.id === row.service_id);
    const barber = DEMO_BARBERS.find((b) => b.id === row.barber_id);
    return {
      id: row.id,
      reference: row.reference,
      manageToken: row.manage_token,
      serviceId: row.service_id,
      serviceName: service?.name || row.service_id,
      barberId: row.barber_id,
      barberName: barber?.name || row.barber_id,
      date: row.date,
      startTime: formatMinutesTo24h(row.start_min),
      startTimeUk: formatMinutesToUkTime(row.start_min),
      endTimeUk: formatMinutesToUkTime(row.end_min),
      durationMin: row.duration_min,
      pricePounds: row.price_pounds,
      customerName: row.customer_name,
      customerPhone: row.customer_phone,
      styleId: row.style_id || '',
      status: row.status,
      createdAt: row.created_at,
    };
  }

  function cancelByToken(token) {
    const row = db.prepare('SELECT * FROM appointments WHERE manage_token = ?').get(token);
    if (!row) return { status: 404, body: { error: 'Booking link not found.' } };
    db.prepare(`UPDATE appointments SET status = 'cancelled' WHERE id = ?`).run(row.id);
    const updated = db.prepare('SELECT * FROM appointments WHERE id = ?').get(row.id);
    return { status: 200, body: { reservation: formatReservationRow(updated) } };
  }

  // Staff authentication (PIN configurable via process.env.STAFF_PIN; demo default 2468)
  function staffLogin(pin) {
    const expectedPin = process.env.STAFF_PIN || '2468';
    if (String(pin || '').trim() !== expectedPin) {
      return { status: 401, body: { error: 'Incorrect staff PIN.' } };
    }
    const token = crypto.randomBytes(24).toString('hex');
    const expiresAt = Date.now() + 12 * 60 * 60 * 1000;
    db.prepare('INSERT INTO staff_sessions (token, expires_at) VALUES (?, ?)').run(token, expiresAt);
    return { status: 200, body: { token, expiresAt } };
  }

  function verifyStaffToken(token) {
    if (!token) return false;
    const row = db.prepare('SELECT expires_at FROM staff_sessions WHERE token = ?').get(token);
    if (!row || row.expires_at < Date.now()) return false;
    return true;
  }

  function getStaffDiary(dateStr) {
    const appts = db
      .prepare('SELECT * FROM appointments WHERE date = ? ORDER BY start_min ASC')
      .all(dateStr)
      .map(formatReservationRow);

    const blocks = db
      .prepare('SELECT * FROM blocks WHERE date = ? ORDER BY start_min ASC')
      .all(dateStr)
      .map((b) => ({
        id: b.id,
        barberId: b.barber_id,
        barberName: DEMO_BARBERS.find((x) => x.id === b.barber_id)?.name || b.barber_id,
        date: b.date,
        startTimeUk: formatMinutesToUkTime(b.start_min),
        endTimeUk: formatMinutesToUkTime(b.end_min),
        reason: b.reason,
      }));

    return { date: dateStr, appointments: appts, blocks, barbers: DEMO_BARBERS };
  }

  function createStaffBlock({ barberId, date, startTime, endTime, reason }) {
    const startMin = parseTimeToMinutes(startTime);
    const endMin = parseTimeToMinutes(endTime);
    if (startMin === null || endMin === null || endMin <= startMin) {
      return { status: 400, body: { error: 'Enter a valid start and end time.' } };
    }
    if (!DEMO_BARBERS.some((b) => b.id === barberId)) {
      return { status: 400, body: { error: 'Select a valid barber.' } };
    }
    const cleanReason = String(reason || 'Blocked time').trim();
    db.prepare(
      'INSERT INTO blocks (barber_id, date, start_min, end_min, reason, created_at) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(barberId, date, startMin, endMin, cleanReason, new Date().toISOString());
    return { status: 201, body: { ok: true } };
  }

  function deleteStaffBlock(id) {
    db.prepare('DELETE FROM blocks WHERE id = ?').run(Number(id));
    return { status: 200, body: { ok: true } };
  }

  function updateAppointmentStatus(id, status) {
    if (!['confirmed', 'cancelled', 'completed'].includes(status)) {
      return { status: 400, body: { error: 'Invalid status.' } };
    }
    db.prepare('UPDATE appointments SET status = ? WHERE id = ?').run(status, Number(id));
    const row = db.prepare('SELECT * FROM appointments WHERE id = ?').get(Number(id));
    if (!row) return { status: 404, body: { error: 'Appointment not found.' } };
    return { status: 200, body: { reservation: formatReservationRow(row) } };
  }

  return {
    getConfig: () => ({
      demoMode: true,
      timezone: TIMEZONE,
      services: DEMO_SERVICES,
      barbers: DEMO_BARBERS,
      londonToday: getLondonNow().dateStr,
    }),
    getAvailabilityForDate,
    findNextAvailableDate,
    createReservation,
    cancelByToken,
    staffLogin,
    verifyStaffToken,
    getStaffDiary,
    createStaffBlock,
    deleteStaffBlock,
    updateAppointmentStatus,
    close: () => db.close(),
  };
}
