import React, { useEffect, useState } from 'react';
import { AssetImage } from '../components/AssetImage';
import { Layout } from '../components/Layout';
import { getLookbookStyle } from '../data/lookbook';
import { formatUkDate } from '../hooks/useBookingConfig';

interface DiaryAppointment {
  id: number;
  reference: string;
  serviceName: string;
  barberName: string;
  startTimeUk: string;
  endTimeUk: string;
  customerName: string;
  customerPhone: string;
  styleId: string;
  status: string;
}

interface DiaryBlock {
  id: number;
  barberName: string;
  startTimeUk: string;
  endTimeUk: string;
  reason: string;
}

interface DiaryResponse {
  date: string;
  appointments: DiaryAppointment[];
  blocks: DiaryBlock[];
  barbers: { id: string; name: string }[];
}

export const StaffPage: React.FC = () => {
  const [token, setToken] = useState<string>(() => sessionStorage.getItem('restyle_staff_token') || '');
  const [pin, setPin] = useState('');
  const [authError, setAuthError] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [diary, setDiary] = useState<DiaryResponse | null>(null);

  const [blockBarber, setBlockBarber] = useState('barber-sam');
  const [blockStart, setBlockStart] = useState('12:00');
  const [blockEnd, setBlockEnd] = useState('12:30');
  const [blockReason, setBlockReason] = useState('Lunch / break');

  useEffect(() => {
    document.title = 'Staff Diary — Re-Style Barber';
  }, []);

  const fetchDiary = async (activeToken: string, targetDate: string) => {
    const res = await fetch(`/api/staff/diary?date=${encodeURIComponent(targetDate)}`, {
      headers: { Authorization: `Bearer ${activeToken}` },
    });
    if (res.status === 401) {
      sessionStorage.removeItem('restyle_staff_token');
      setToken('');
      return;
    }
    if (res.ok) {
      const data: DiaryResponse = await res.json();
      setDiary(data);
    }
  };

  useEffect(() => {
    if (token) {
      fetchDiary(token, date);
    }
  }, [token, date]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/staff/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || 'Sign-in failed.');
      return;
    }
    sessionStorage.setItem('restyle_staff_token', data.token);
    setToken(data.token);
    setPin('');
  };

  const handleAddBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/staff/blocks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        barberId: blockBarber,
        date,
        startTime: blockStart,
        endTime: blockEnd,
        reason: blockReason,
      }),
    });
    if (res.ok) {
      fetchDiary(token, date);
    }
  };

  const handleDeleteBlock = async (id: number) => {
    const res = await fetch(`/api/staff/blocks/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) fetchDiary(token, date);
  };

  const handleUpdateAppt = async (id: number, status: string) => {
    const res = await fetch(`/api/staff/appointments/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) fetchDiary(token, date);
  };

  return (
    <Layout>
      <section className="section surface-ivory on-ivory">
        <div className="container booking-container">
          <p className="eyebrow">Staff only</p>
          <h1 className="display-lg">Barber diary</h1>

          {!token ? (
            <form className="booking-panel" style={{ marginTop: '1.5rem' }} onSubmit={handleLogin}>
              <h2 className="display-md">Sign in</h2>
              <p className="muted" style={{ marginTop: '0.35rem' }}>
                Enter the shop PIN to view today’s appointments, haircut references and blocked
                times. (Local demo PIN: <code>2468</code>)
              </p>
              <div className="field" style={{ marginTop: '1rem', maxWidth: '16rem' }}>
                <label htmlFor="staff-pin">Staff PIN</label>
                <input
                  id="staff-pin"
                  type="password"
                  inputMode="numeric"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  required
                />
              </div>
              {authError && (
                <div className="alert-box" role="alert">
                  {authError}
                </div>
              )}
              <div style={{ marginTop: '1.25rem' }}>
                <button type="submit" className="btn btn-oxblood">
                  Open diary
                </button>
              </div>
            </form>
          ) : (
            <div style={{ display: 'grid', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div className="booking-panel">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    gap: '1rem',
                  }}
                >
                  <div className="field">
                    <label htmlFor="diary-date">Diary date</label>
                    <input
                      id="diary-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline-dark btn-sm"
                    onClick={() => {
                      sessionStorage.removeItem('restyle_staff_token');
                      setToken('');
                    }}
                  >
                    Sign out
                  </button>
                </div>

                <h2 className="display-md" style={{ marginTop: '1.5rem' }}>
                  Appointments · {formatUkDate(date)}
                </h2>

                {!diary || diary.appointments.length === 0 ? (
                  <p className="muted" style={{ marginTop: '0.75rem' }}>
                    No appointments booked for this date.
                  </p>
                ) : (
                  <ul className="cut-list" style={{ marginTop: '1rem' }}>
                    {diary.appointments.map((appt) => {
                      const style = getLookbookStyle(appt.styleId);
                      return (
                        <li key={appt.id} className="cut-row">
                          <div>
                            <strong>
                              {appt.startTimeUk} – {appt.endTimeUk} · {appt.serviceName}
                            </strong>
                            <p className="muted" style={{ margin: '0.2rem 0 0', fontSize: '0.9rem' }}>
                              {appt.customerName} ({appt.customerPhone}) · {appt.barberName} · Ref{' '}
                              <code>{appt.reference}</code> ·{' '}
                              <strong style={{ textTransform: 'capitalize' }}>{appt.status}</strong>
                            </p>
                            {style && (
                              <div className="style-ref-chip" style={{ marginTop: '0.65rem' }}>
                                <AssetImage slotId={style.masterSlotId} />
                                <div>
                                  <strong style={{ display: 'block' }}>{style.shortTitle}</strong>
                                  <span className="muted" style={{ fontSize: '0.82rem' }}>
                                    “{style.whatToAskFor}”
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {appt.status === 'confirmed' && (
                              <>
                                <button
                                  type="button"
                                  className="btn btn-outline-dark btn-sm"
                                  onClick={() => handleUpdateAppt(appt.id, 'completed')}
                                >
                                  Complete
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-outline-dark btn-sm"
                                  onClick={() => handleUpdateAppt(appt.id, 'cancelled')}
                                >
                                  Cancel
                                </button>
                              </>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <form className="booking-panel" onSubmit={handleAddBlock}>
                <h2 className="display-md">Block time</h2>
                <div className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(11rem, 1fr))' }}>
                  <div className="field">
                    <label htmlFor="block-barber">Barber</label>
                    <select
                      id="block-barber"
                      value={blockBarber}
                      onChange={(e) => setBlockBarber(e.target.value)}
                    >
                      {(diary?.barbers || []).map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="block-start">Start</label>
                    <input
                      id="block-start"
                      type="time"
                      value={blockStart}
                      onChange={(e) => setBlockStart(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="block-end">End</label>
                    <input
                      id="block-end"
                      type="time"
                      value={blockEnd}
                      onChange={(e) => setBlockEnd(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="block-reason">Reason</label>
                    <input
                      id="block-reason"
                      type="text"
                      value={blockReason}
                      onChange={(e) => setBlockReason(e.target.value)}
                    />
                  </div>
                </div>
                <div style={{ marginTop: '1rem' }}>
                  <button type="submit" className="btn btn-oxblood btn-sm">
                    Add blocked time
                  </button>
                </div>

                {diary && diary.blocks.length > 0 && (
                  <ul className="cut-list" style={{ marginTop: '1.25rem' }}>
                    {diary.blocks.map((bl) => (
                      <li key={bl.id} className="cut-row">
                        <span>
                          <strong>
                            {bl.startTimeUk} – {bl.endTimeUk}
                          </strong>{' '}
                          · {bl.barberName} ({bl.reason})
                        </span>
                        <button
                          type="button"
                          className="btn btn-outline-dark btn-sm"
                          onClick={() => handleDeleteBlock(bl.id)}
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </form>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};
