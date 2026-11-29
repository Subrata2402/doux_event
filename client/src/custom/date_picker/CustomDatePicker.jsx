import React, { useEffect, useRef, useState } from 'react';
import dayjs from 'dayjs';
import { MdChevronLeft, MdChevronRight, MdClear, MdOutlineCalendarToday } from 'react-icons/md';
import CustomDropDown from '../drop_down/CustomDropDown';
import './CustomDatePicker.scss';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function toDayjs(value) {
  if (!value) return null;
  if (dayjs.isDayjs(value)) return value.isValid() ? value : null;
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed : null;
}

/**
 * CustomDatePicker component renders a custom calendar popover date picker.
 *
 * @component
 * @param {Object} props - The properties object.
 * @param {import('dayjs').Dayjs|Date|string|null} props.date - The currently selected date.
 * @param {function} props.setDate - Function to update the selected date (receives a dayjs object or null).
 * @param {string} [props.width] - Optional CSS width for the trigger container.
 * @param {string} [props.placeholder='Select date'] - Placeholder text when no date is selected.
 * @returns {JSX.Element} The rendered CustomDatePicker component.
 */
function CustomDatePicker({ date, setDate, width, placeholder = 'Select date' }) {
  const selected = toDayjs(date);
  const [open, setOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState(() => (selected || dayjs()).startOf('month'));
  const containerRef = useRef(null);

  useEffect(() => {
    if (selected) {
      setViewMonth(selected.startOf('month'));
    }
  }, [date]);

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

  const startOfMonth = viewMonth.startOf('month');
  const startDayOfWeek = startOfMonth.day();
  const gridStart = startOfMonth.subtract(startDayOfWeek, 'day');

  const days = Array.from({ length: 42 }, (_, idx) => gridStart.add(idx, 'day'));
  const today = dayjs();

  const currentYear = today.year();
  const years = Array.from({ length: 21 }, (_, i) => currentYear - 5 + i);

  const handleSelectDay = (day) => {
    setDate(day);
    setOpen(false);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setDate(null);
  };

  return (
    <div
      className="custom-date-picker"
      ref={containerRef}
      style={width ? { width } : undefined}
    >
      <button
        type="button"
        className={`cdp-trigger ${open ? 'open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <MdOutlineCalendarToday className="cdp-icon" />
        <span className={`cdp-value ${selected ? '' : 'is-placeholder'}`}>
          {selected ? selected.format('MMM D, YYYY') : placeholder}
        </span>
        {selected && (
          <span
            role="button"
            tabIndex={0}
            aria-label="Clear date"
            className="cdp-clear"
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
        <div className="cdp-popover" role="dialog" aria-label="Choose date">
          <div className="cdp-header">
            <button
              type="button"
              className="cdp-nav-btn"
              onClick={() => setViewMonth((m) => m.subtract(1, 'month'))}
              aria-label="Previous month"
            >
              <MdChevronLeft size={20} />
            </button>

            <div className="cdp-month-year">
              <CustomDropDown
                size="sm"
                showCheck={false}
                items={MONTHS.map((name, idx) => ({ label: name.slice(0, 3), value: idx }))}
                value={viewMonth.month()}
                setValue={(val) => setViewMonth((m) => m.month(val))}
                menuWidth="8.5rem"
              />
              <CustomDropDown
                size="sm"
                showCheck={false}
                items={years.map((yr) => ({ label: String(yr), value: yr }))}
                value={viewMonth.year()}
                setValue={(val) => setViewMonth((m) => m.year(val))}
                menuWidth="6.5rem"
                align="right"
              />
            </div>

            <button
              type="button"
              className="cdp-nav-btn"
              onClick={() => setViewMonth((m) => m.add(1, 'month'))}
              aria-label="Next month"
            >
              <MdChevronRight size={20} />
            </button>
          </div>

          <div className="cdp-weekdays">
            {WEEKDAYS.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="cdp-days">
            {days.map((day) => {
              const isCurrentMonth = day.month() === viewMonth.month();
              const isToday = day.isSame(today, 'day');
              const isSelected = selected ? day.isSame(selected, 'day') : false;

              return (
                <button
                  key={day.format('YYYY-MM-DD')}
                  type="button"
                  onClick={() => handleSelectDay(day)}
                  className={[
                    'cdp-day',
                    !isCurrentMonth ? 'outside' : '',
                    isToday ? 'today' : '',
                    isSelected ? 'selected' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {day.date()}
                </button>
              );
            })}
          </div>

          <div className="cdp-footer">
            <button
              type="button"
              className="cdp-footer-btn"
              onClick={() => {
                const now = dayjs();
                setViewMonth(now.startOf('month'));
                handleSelectDay(now);
              }}
            >
              Today
            </button>
            <button
              type="button"
              className="cdp-footer-btn muted"
              onClick={() => {
                setDate(null);
                setOpen(false);
              }}
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomDatePicker;
