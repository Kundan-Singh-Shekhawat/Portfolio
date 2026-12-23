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
    name: 'Room A',
    bookings: [
      { id: 'a1', start: 9, end: 11, label: '09:00–11:00' },
      { id: 'a2', start: 14, end: 15.5, label: '14:00–15:30' },
    ],
  },
  {
    id: 'room-b',
    name: 'Room B',
    bookings: [
      { id: 'b1', start: 10, end: 12, label: '10:00–12:00' },
      { id: 'b2', start: 15, end: 17, label: '15:00–17:00' },
    ],
  },
  {
    id: 'room-c',
    name: 'Room C',
    bookings: [
      { id: 'c1', start: 11, end: 13, label: '11:00–13:00' },
      { id: 'c2', start: 16, end: 17.5, label: '16:00–17:30' },
    ],
  },
];

const HOURS_START = 8;
const HOURS_END = 18;
const TOTAL_HOURS = HOURS_END - HOURS_START;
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
  function position(start: number, end: number) {
    return { left: ((start - HOURS_START) / TOTAL_HOURS) * 100 + '%', width: ((end - start) / TOTAL_HOURS) * 100 + '%' };
  }

  return <div className="demo-content">
    <div className="room-calendar" aria-label="Room schedule" role="group">
      <div className="hour-axis">{[8, 10, 12, 14, 16, 18].map(hour => <span key={hour}>{hour}</span>)}</div>
      {ROOMS.map(room => <div className="room-track" key={room.id}>
        <button aria-pressed={room === activeRoom} onClick={() => setSelectedRoomId(room.id)}>{room.name}</button>
        <div className="time-track" onClick={event => {
          const bounds = event.currentTarget.getBoundingClientRect();
          const offset = (event.clientX - bounds.left) / bounds.width;
          setSelectedRoomId(room.id);
          setStartHour(HOURS_START + Math.round(offset * TOTAL_HOURS * 2) / 2);
        }}>
          {room.bookings.map(slot => <span className="reserved" key={slot.id} title={slot.label} style={position(slot.start,slot.end)}>
            <span className="sr-only">Reserved {slot.label}</span>
          </span>)}
          {room === activeRoom && <span className={isConflict ? 'candidate conflict' : 'candidate'} style={position(clampedStart,endHour)} />}
        </div>
      </div>)}
    </div>
    <div className="durations" role="group" aria-label="Duration">
      <span>Duration</span>
      {[0.5,1,1.5,2].map(hours => <button key={hours} aria-pressed={duration === hours} onClick={() => setDuration(hours)}>{hours}h</button>)}
    </div>
    <input type="range" min={HOURS_START} max={HOURS_END-duration} step={0.5} value={clampedStart}
      onChange={event => setStartHour(event.target.valueAsNumber)} aria-label="Start time" aria-valuetext={formatHour(clampedStart)}
      style={{ '--range-progress': ((clampedStart-HOURS_START)/(TOTAL_HOURS-duration))*100+'%' } as React.CSSProperties}
      className="plate-slider w-full" />
    <output className="demo-result">{slotLabel}
      <span className={isConflict ? 'status-danger' : 'status-safe'}>{isConflict ? 'Time conflict' : 'Booked'}</span>
    </output>
  </div>;
}
