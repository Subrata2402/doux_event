import React, { useEffect, useRef, useState } from 'react';
import dayjs from 'dayjs';
import { MdClear, MdOutlineAccessTime } from 'react-icons/md';
import './CustomTimePicker.scss';

const HOURS_12 = Array.from({ length: 12 }, (_, i) => i + 1);
const MINUTES = Array.from({ length: 60 }, (_, i) => i);
const PERIODS = ['AM', 'PM'];

function parseTimeValue(value) {
  if (!value) return null;
  if (dayjs.isDayjs(value)) return value.isValid() ? value : null;

  if (typeof value === 'string') {
    const match12 = value.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)$/i);
    if (match12) {
      let hour = Number(match12[1]);
      const minute = Number(match12[2]);
      const period = match12[3].toUpperCase();
      if (period === 'PM' && hour < 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return dayjs().hour(hour).minute(minute).second(0).millisecond(0);
    }
    const match24 = value.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
    if (match24) {
      return dayjs()
        .hour(Number(match24[1]))
        .minute(Number(match24[2]))
        .second(0)
        .millisecond(0);
    }
  }

  const parsed = dayjs(value);
  return parsed.isValid() ? parsed : null;
}

/**
 * CustomTimePicker component renders a custom popover time selector (12-hour format with AM/PM).
 *
 * @component
 * @param {Object} props - The properties object.
 * @param {import('dayjs').Dayjs|Date|string|null} props.value - The current time value.
 * @param {function} props.setValue - Function to update the time value (receives a dayjs object or null).
 * @param {string} [props.placeholder='Select time'] - Placeholder text when no time is selected.
 * @returns {JSX.Element} The rendered CustomTimePicker component.
 */
function CustomTimePicker({ value, setValue, placeholder = 'Select time' }) {
  const selected = parseTimeValue(value);
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const activeTime = selected || dayjs().hour(12).minute(0).second(0).millisecond(0);
  const activeHour24 = activeTime.hour();
  const activePeriod = activeHour24 >= 12 ? 'PM' : 'AM';
  const activeHour12 = activeHour24 % 12 === 0 ? 12 : activeHour24 % 12;
  const activeMinute = activeTime.minute();

  const updateTime = (hour12, minute, period) => {
    let hour24 = hour12 % 12;
    if (period === 'PM') hour24 += 12;
    const next = (selected || dayjs())
      .hour(hour24)
      .minute(minute)
      .second(0)
      .millisecond(0);
    setValue(next);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setValue(null);
  };

  return (
    <div className="custom-time-picker" ref={containerRef}>
      <button
        type="button"
        className={`ctp-trigger ${open ? 'open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <MdOutlineAccessTime className="ctp-icon" />
        <span className={`ctp-value ${selected ? '' : 'is-placeholder'}`}>
          {selected ? selected.format('hh:mm A') : placeholder}
        </span>
        {selected && (
          <span
            role="button"
            tabIndex={0}
            aria-label="Clear time"
            className="ctp-clear"
            onClick={handleClear}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleClear(e);
            }}
          >
            <MdClear size={16} />
          </span>
        )}
      </button>

      {open && (
        <div className="ctp-popover" role="dialog" aria-label="Choose time">
          <div className="ctp-columns">
            <div className="ctp-column">
              <div className="ctp-col-label">Hr</div>
              <div className="ctp-list">
                {HOURS_12.map((hr) => (
                  <button
                    key={hr}
                    type="button"
                    className={`ctp-option ${selected && activeHour12 === hr ? 'selected' : ''}`}
                    onClick={() => updateTime(hr, activeMinute, activePeriod)}
                  >
                    {String(hr).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>

            <div className="ctp-column">
              <div className="ctp-col-label">Min</div>
              <div className="ctp-list">
                {MINUTES.map((min) => (
                  <button
                    key={min}
                    type="button"
                    className={`ctp-option ${selected && activeMinute === min ? 'selected' : ''}`}
                    onClick={() => updateTime(activeHour12, min, activePeriod)}
                  >
                    {String(min).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>

            <div className="ctp-column period">
              <div className="ctp-col-label">Period</div>
              <div className="ctp-list">
                {PERIODS.map((period) => (
                  <button
                    key={period}
                    type="button"
                    className={`ctp-option ${selected && activePeriod === period ? 'selected' : ''}`}
                    onClick={() => updateTime(activeHour12, activeMinute, period)}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="ctp-footer">
            <button
              type="button"
              className="ctp-footer-btn"
              onClick={() => setValue(dayjs().second(0).millisecond(0))}
            >
              Now
            </button>
            <div className="ctp-footer-actions">
              <button
                type="button"
                className="ctp-footer-btn muted"
                onClick={() => {
                  setValue(null);
                  setOpen(false);
                }}
              >
                Clear
              </button>
              <button
                type="button"
                className="ctp-footer-btn primary"
                onClick={() => setOpen(false)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomTimePicker;
