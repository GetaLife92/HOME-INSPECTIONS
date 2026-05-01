import { useEffect, useState } from 'react';
import { Calendar, Clock, Loader2 } from 'lucide-react';
import { checkUnavailableSlots, fetchBookedSlots } from '../../lib/api';

const TIME_SLOTS = [
  { label: '8:00 AM', value: '08:00:00' },
  { label: '10:30 AM', value: '10:30:00' },
  { label: '1:00 PM', value: '13:00:00' },
  { label: '3:30 PM', value: '15:30:00' },
];

interface DateTimePickerProps {
  selectedDate: string;
  selectedTime: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
}

export default function DateTimePicker({
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
}: DateTimePickerProps) {
  const [blockedTimes, setBlockedTimes] = useState<string[]>([]);
  const [isFullDay, setIsFullDay] = useState(false);
  const [loading, setLoading] = useState(false);

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  useEffect(() => {
    if (!selectedDate) return;

    setLoading(true);
    setBlockedTimes([]);
    setIsFullDay(false);

    Promise.all([checkUnavailableSlots(selectedDate), fetchBookedSlots(selectedDate)])
      .then(([unavailable, booked]) => {
        const fullDay = unavailable.some((s) => s.is_full_day);
        setIsFullDay(fullDay);
        const blocked = [
          ...unavailable.filter((s) => !s.is_full_day && s.blocked_time).map((s) => s.blocked_time!),
          ...booked,
        ];
        setBlockedTimes(blocked);
      })
      .finally(() => setLoading(false));
  }, [selectedDate]);

  const isBlocked = (value: string) => {
    if (isFullDay) return true;
    return blockedTimes.some((b) => b.startsWith(value.slice(0, 5)));
  };

  return (
    <div className="space-y-5">
      {/* Date */}
      <div>
        <label htmlFor="scheduled_date" className="flex items-center gap-2 text-xs font-black text-ink uppercase tracking-widest mb-2">
          <Calendar className="w-4 h-4 text-safety-orange" />
          Inspection Date
        </label>
        <input
          id="scheduled_date"
          type="date"
          min={minDateStr}
          value={selectedDate}
          onChange={(e) => {
            onDateChange(e.target.value);
            onTimeChange('');
          }}
          className="w-full border-2 border-light-gray rounded-lg px-4 py-3 text-ink font-medium focus:outline-none focus:border-navy transition-colors bg-white"
        />
      </div>

      {/* Time */}
      {selectedDate && (
        <div>
          <label className="flex items-center gap-2 text-xs font-black text-ink uppercase tracking-widest mb-3">
            <Clock className="w-4 h-4 text-safety-orange" />
            Available Time Slots
          </label>

          {loading ? (
            <div className="flex items-center gap-2 text-body py-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">Checking availability...</span>
            </div>
          ) : isFullDay ? (
            <p className="text-red-600 text-sm font-semibold py-2 bg-red-50 border border-red-200 rounded-lg px-4">
              This date is fully booked. Please select a different date.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TIME_SLOTS.map((slot) => {
                const blocked = isBlocked(slot.value);
                const active = selectedTime === slot.value;
                return (
                  <button
                    key={slot.value}
                    type="button"
                    disabled={blocked}
                    onClick={() => onTimeChange(slot.value)}
                    className={`py-3 rounded-lg text-sm font-bold border-2 transition-all ${
                      blocked
                        ? 'bg-light-gray text-muted border-light-gray cursor-not-allowed'
                        : active
                        ? 'bg-navy text-white border-navy shadow-md'
                        : 'bg-white text-ink border-light-gray hover:border-navy hover:text-navy'
                    }`}
                  >
                    {slot.label}
                    {blocked && <span className="block text-xs font-normal mt-0.5 text-muted">Booked</span>}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
