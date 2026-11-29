import React, { useEffect, useRef, useState } from 'react';
import { FaCheck } from 'react-icons/fa6';
import { MdKeyboardArrowDown } from 'react-icons/md';
import './CustomDropDown.scss';

function normalizeItem(item) {
  if (typeof item === 'string' || typeof item === 'number') {
    return { label: String(item), value: item, icon: null };
  }
  const label = item.label ?? item.text ?? String(item.value ?? '');
  const value = item.value !== undefined ? item.value : (item.text ?? item.label);
  return { label, value, icon: item.icon || null };
}

/**
 * CustomDropDown component renders a custom accessible dropdown menu.
 *
 * @component
 * @param {Object} props - The properties object.
 * @param {Array<string|number|Object>} props.items - Items to display in the dropdown.
 * @param {any} [props.value] - The currently selected value.
 * @param {function} [props.setValue] - Callback invoked with (value, item) on selection.
 * @param {string} [props.placeholder='Select option'] - Placeholder text when nothing is selected.
 * @param {string} [props.width] - Optional CSS width for the dropdown container.
 * @param {string} [props.menuWidth] - Optional CSS min-width for the dropdown menu.
 * @param {'left'|'right'} [props.align='left'] - Horizontal alignment of the popover menu.
 * @param {'down'|'up'} [props.direction='down'] - Vertical opening direction of the popover menu.
 * @param {'md'|'sm'} [props.size='md'] - Visual size variant.
 * @param {React.ReactNode} [props.trigger] - Optional custom trigger element instead of the default button.
 * @param {React.ReactNode} [props.compactIcon] - Optional icon shown on compact mobile viewports.
 * @param {boolean} [props.showCheck=true] - Whether to show a checkmark next to the selected item.
 * @returns {JSX.Element} The rendered CustomDropDown component.
 */
function CustomDropDown({
  items = [],
  value,
  setValue,
  placeholder = 'Select option',
  width,
  menuWidth,
  align = 'left',
  direction = 'down',
  size = 'md',
  trigger,
  compactIcon,
  showCheck = true,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const normalizedItems = items.map(normalizeItem);
  const selectedItem = normalizedItems.find((item) => item.value === value);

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

  const handleSelect = (item) => {
    setValue?.(item.value, item);
    setOpen(false);
  };

  return (
    <div
      className={`custom-dropdown size-${size} ${compactIcon ? 'has-compact' : ''}`}
      ref={containerRef}
      style={width ? { width } : undefined}
    >
      {trigger ? (
        <div
          className="cdd-custom-trigger"
          role="button"
          tabIndex={0}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setOpen((prev) => !prev);
            }
          }}
        >
          {trigger}
        </div>
      ) : (
        <button
          type="button"
          className={`cdd-trigger ${open ? 'open' : ''}`}
          onClick={() => setOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          {compactIcon && <span className="cdd-compact-icon">{compactIcon}</span>}
          <span className={`cdd-value ${selectedItem ? '' : 'is-placeholder'}`}>
            {selectedItem ? selectedItem.label : placeholder}
          </span>
          <MdKeyboardArrowDown className={`cdd-chevron ${open ? 'rotated' : ''}`} />
        </button>
      )}

      {open && (
        <div
          className={`cdd-menu align-${align} dir-${direction}`}
          role="listbox"
          style={menuWidth ? { minWidth: menuWidth } : undefined}
        >
          {normalizedItems.map((item, index) => {
            const isSelected = selectedItem && selectedItem.value === item.value;
            return (
              <button
                key={`${item.label}-${index}`}
                type="button"
                role="option"
                aria-selected={Boolean(isSelected)}
                className={`cdd-item ${isSelected ? 'selected' : ''}`}
                onClick={() => handleSelect(item)}
              >
                <span className="cdd-item-content">
                  {item.icon && <span className="cdd-item-icon">{item.icon}</span>}
                  <span>{item.label}</span>
                </span>
                {showCheck && isSelected && <FaCheck className="cdd-check" size={13} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default CustomDropDown;
