import { useState } from 'react';

interface BookingSlot {
  id: string;
  start: number;
  end: number;
  label: string;
}

interface RoomSchedule {
  id: string;
  name: string;
  bookings: BookingSlot[];
}

const ROOMS: RoomSchedule[] = [
  {
    id: 'room-a',
    name: 'ROOM A',
    bookings: [
      { id: 'a1', start: 9, end: 11, label: '09:00–11:00' },
      { id: 'a2', start: 14, end: 15.5, label: '14:00–15:30' },
    ],
  },
  {
    id: 'room-b',
    name: 'ROOM B',
    bookings: [
      { id: 'b1', start: 10, end: 12, label: '10:00–12:00' },
      { id: 'b2', start: 15, end: 17, label: '15:00–17:00' },
    ],
  },
  {
    id: 'room-c',
    name: 'ROOM C',
    bookings: [
      { id: 'c1', start: 11, end: 13, label: '11:00–13:00' },
      { id: 'c2', start: 16, end: 17.5, label: '16:00–17:30' },
    ],
  },
];

const HOURS_START = 8;
const HOURS_END = 18;
const TOTAL_HOURS = HOURS_END - HOURS_START;
const GRID_LEFT = 86;
const GRID_RIGHT = 604;
const GRID_WIDTH = GRID_RIGHT - GRID_LEFT;
const TRACK_Y = [78, 146, 214];
const TRACK_HEIGHT = 38;

function formatHour(hour: number): string {
  const whole = Math.floor(hour);
  const mins = Math.round((hour - whole) * 60);
  return `${String(whole).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

function hasBookingConflict(
  existing: BookingSlot[],
  newStart: number,
  newEnd: number
): BookingSlot[] {
  return existing.filter((slot) => !(newEnd <= slot.start || newStart >= slot.end));
}

function hourToX(hour: number): number {
  return GRID_LEFT + ((hour - HOURS_START) / TOTAL_HOURS) * GRID_WIDTH;
}

/**
 * Interactive room-schedule overlap plate for Meeting Room Booking System.
 */
export function PlateMeetingRoom() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>('room-a');
  const [startHour, setStartHour] = useState<number>(11);
  const [duration, setDuration] = useState<number>(1.5);

  const clampedStart = Math.min(startHour, HOURS_END - duration);
  const endHour = clampedStart + duration;
  const activeRoomIndex = Math.max(
    0,
    ROOMS.findIndex((room) => room.id === selectedRoomId)
  );
  const activeRoom = ROOMS[activeRoomIndex];
  const conflicts = hasBookingConflict(activeRoom.bookings, clampedStart, endHour);
  const isConflict = conflicts.length > 0;

  const slotLabel = `${formatHour(clampedStart)}–${formatHour(endHour)}`;
  const envelopeJson = isConflict
    ? `{"data": null, "error": "Slot overlaps ${conflicts[0].label} in ${activeRoom.name}"}`
    : `{"data": {"room": "${activeRoom.name}", "slot": "${slotLabel}"}, "error": null}`;

  return (
    <div>
      <div className="px-4 sm:px-5 pt-5">
        <div className="schedule-scroll" tabIndex={0} role="region" aria-label="Room schedule chart">
        <svg
          viewBox="0 0 640 300"
          fill="none"
          role="img"
          aria-label={`Room schedule timeline showing ${activeRoom.name} candidate ${slotLabel} returning ${isConflict ? '409 Conflict' : '201 Created'}`}
          className="w-full h-auto block"
        >
          <defs>
            <pattern
              id="conflict-hatch"
              width="8"
              height="8"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="var(--status-danger)"
                strokeWidth="1.5"
              />
            </pattern>
          </defs>

          <rect width="640" height="300" fill="var(--bg-widget)" />

          {/* Vertical hour grid lines */}
          {Array.from({ length: TOTAL_HOURS + 1 }, (_, i) => {
            const hour = HOURS_START + i;
            const x = hourToX(hour);
            const showLabel = i % 2 === 0;
            return (
              <g key={hour}>
                <line
                  x1={x}
                  y1={56}
                  x2={x}
                  y2={266}
                  stroke={
                    showLabel ? 'var(--text-muted)' : 'var(--text-muted)'
                  }
                  strokeWidth="1"
                />
                {showLabel && (
                  <text
                    x={x}
                    y={44}
                    fill="var(--text-muted)"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    fontSize="12"
                    textAnchor="middle"
                  >
                    {`${String(hour).padStart(2, '0')}:00`}
                  </text>
                )}
              </g>
            );
          })}

          {/* Room tracks and existing reservations */}
          {ROOMS.map((room, idx) => {
            const y = TRACK_Y[idx];
            const isActive = room.id === activeRoom.id;
            return (
              <g key={room.id}>
                <rect
                  x={GRID_LEFT}
                  y={y}
                  width={GRID_WIDTH}
                  height={TRACK_HEIGHT}
                  rx="4"
                  stroke={isActive ? 'var(--accent-primary)' : 'var(--border-control)'}
                  strokeWidth="1"
                  fill={isActive ? 'rgba(255,255,255,0.04)' : 'transparent'}
                />
                <text
                  x={GRID_LEFT - 12}
                  y={y + TRACK_HEIGHT / 2 + 4}
                  fill={isActive ? 'var(--text-primary)' : 'var(--text-muted)'}
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontSize="12"
                  textAnchor="end"
                >
                  {room.name}
                </text>

                {room.bookings.map((booking) => {
                  const x = hourToX(booking.start);
                  const width = hourToX(booking.end) - x;
                  return (
                    <g key={booking.id}>
                      <rect
                        x={x}
                        y={y + 4}
                        width={width}
                        height={TRACK_HEIGHT - 8}
                        rx="9"
                        fill="var(--bg-surface-2)"
                        stroke="var(--text-muted)"
                        strokeWidth="1"
                      />
                      <text
                        x={x + width / 2}
                        y={y + TRACK_HEIGHT / 2 + 3.5}
                        fill="var(--text-muted)"
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        textLength={width - 10} lengthAdjust="spacingAndGlyphs" fontSize="15"
                        textAnchor="middle"
                      >
                        {booking.label}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Candidate booking slot */}
          {(() => {
            const y = TRACK_Y[activeRoomIndex];
            const x = hourToX(clampedStart);
            const width = hourToX(endHour) - x;
            return (
              <g>
                <rect
                  x={x}
                  y={y - 3}
                  width={width}
                  height={TRACK_HEIGHT + 6}
                  rx="4"
                  fill={isConflict ? 'var(--status-danger-bg)' : 'var(--status-safe-bg)'}
                  stroke={isConflict ? 'var(--status-danger)' : 'var(--status-safe)'}
                  strokeWidth="1.75"
                  strokeDasharray={isConflict ? '5 3' : undefined}
                />
                {isConflict &&
                  conflicts.map((slot) => {
                    const overlapStart = Math.max(clampedStart, slot.start);
                    const overlapEnd = Math.min(endHour, slot.end);
                    const ox = hourToX(overlapStart);
                    const ow = Math.max(4, hourToX(overlapEnd) - ox);
                    return (
                      <rect
                        key={slot.id}
                        x={ox}
                        y={y - 2}
                        width={ow}
                        height={TRACK_HEIGHT + 4}
                        rx="2"
                        fill="url(#conflict-hatch)"
                        opacity="0.48"
                      />
                    );
                  })}
                {isConflict && (
                  <rect
                    x={x + width / 2 - 18}
                    y={y + TRACK_HEIGHT / 2 - 8.5}
                    width="36"
                    height="17"
                    rx="8.5"
                    fill="var(--bg-widget)"
                    stroke="var(--status-danger)"
                    strokeWidth="0.9"
                  />
                )}
                <text
                  x={x + width / 2}
                  y={y + TRACK_HEIGHT / 2 + 3.5}
                  fill={isConflict ? 'var(--status-danger)' : 'var(--status-safe)'}
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  {isConflict ? '409' : '201'}
                </text>
              </g>
            );
          })()}

          {/* Bottom rule caption */}
          <text
            x={GRID_LEFT}
            y={288}
            fill="var(--text-muted)"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="12"
          >
            {'RULE: NOT (NEW_END <= EXISTING_START OR NEW_START >= EXISTING_END)'}
          </text>
          {TRACK_Y.map((y,i) => (
            <rect key={y} x={GRID_LEFT} y={y-8} width={GRID_WIDTH} height={TRACK_HEIGHT+16}
              fill="transparent" className="cursor-pointer" onClick={e => {
                const bounds = e.currentTarget.getBoundingClientRect();
                const offset = (e.clientX - bounds.left) / bounds.width;
                setSelectedRoomId(ROOMS[i].id);
                setStartHour(HOURS_START + Math.round(offset * TOTAL_HOURS * 2) / 2);
              }} />
          ))}
        </svg>
        </div>

        <div className="pt-4 pb-5 space-y-1 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.06em] uppercase text-muted">
          <p className="text-white/95">
            {'RESPONSE ENVELOPE: { "data": ..., "error": ... }'}
          </p>
          <p>SERVICE LAYER · SQLITE + SQLALCHEMY · PYTEST VERIFIED</p>
        </div>
      </div>

      {/* Interactive Slot Control Panel */}
      <div className="border-t border-white/12 p-4 sm:p-5 space-y-4 bg-white/[0.02]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-muted">
            Choose a room and duration
          </span>
          <span
            className={`font-mono-tech text-[10px] uppercase tracking-[0.12em] rounded-full px-2.5 py-0.5 border tabular-nums ${
              isConflict
                ? 'status-danger'
                : 'status-safe'
            }`}
          >
            {isConflict ? '409 CONFLICT' : '201 CREATED'}
          </span>
        </div>

        {/* Room & Duration controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select meeting room">
            {ROOMS.map((room) => {
              const active = room.id === activeRoom.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedRoomId(room.id)}
                  className={`font-mono-tech text-[10px] uppercase tracking-[0.1em] px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                    active
                      ? 'is-selected'
                      : 'widget-option'
                  }`}
                >
                  {room.name}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select duration">
            {[0.5, 1, 1.5, 2].map((dur) => {
              const active = duration === dur;
              return (
                <button
                  key={dur}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDuration(dur)}
                  className={`font-mono-tech text-[10px] px-2.5 py-1.5 rounded-full border transition-all cursor-pointer tabular-nums ${
                    active
                      ? 'is-selected'
                      : 'widget-option'
                  }`}
                >
                  {`${dur}h`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Start Time Slider */}
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={HOURS_START}
            max={HOURS_END - duration}
            step={0.5}
            value={clampedStart}
            onChange={(event) => setStartHour(parseFloat(event.target.value))}
            aria-label="Candidate booking start time"
            style={{ "--range-progress": `${((clampedStart-HOURS_START)/(HOURS_END-duration-HOURS_START))*100}%` } as React.CSSProperties}
            className="plate-slider flex-1"
          />
          <span className="font-mono-tech text-[11px] sm:text-xs text-white shrink-0 whitespace-nowrap min-w-[96px] text-right tabular-nums">
            {slotLabel}
          </span>
        </div>

        {/* Live JSON Envelope Readout */}
        <div className="border border-white/15 bg-black/30 rounded-xl px-3.5 py-2.5 overflow-x-auto">
          <code className="font-mono-tech text-[10px] sm:text-[11px] text-secondary whitespace-pre-wrap block">
            {envelopeJson}
          </code>
        </div>
      </div>
    </div>
  );
}
