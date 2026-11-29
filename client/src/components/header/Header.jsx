import React from 'react';
import { BiSearchAlt, BiCategory } from "react-icons/bi";
import { MdClear } from "react-icons/md";
import './Header.scss';
import { IconButton } from '@mui/material';
import CustomDatePicker from '../../custom/date_picker/CustomDatePicker';
import CustomDropDown from '../../custom/drop_down/CustomDropDown';
import { categories } from '../../utils/data';

/**
 * Header component for displaying a search bar and filter options.
 *
 * @component
 * @param {Object} props - The properties object.
 * @param {string} props.searchText - The current search text.
 * @param {function} props.setSearchText - Function to update the search text.
 * @param {Date} props.date - The currently selected date.
 * @param {function} props.setDate - Function to update the selected date.
 * @param {string} props.category - The currently selected category.
 * @param {function} props.setCategory - Function to update the selected category.
 * @returns {JSX.Element} The rendered Header component.
 */
function Header(props) {
  return (
    <div className="events-header">
      <div className="search-bar">
        <BiSearchAlt className='search-icon' />
        <input
          value={props.searchText}
          onChange={(e) => props.setSearchText(e.target.value)}
          type="text"
          placeholder="Search events"
        />
        {
          props.searchText.trim() &&
          <IconButton
            aria-label="delete"
            size="small"
            onClick={() => props.setSearchText('')}
          >
            <MdClear color='var(--text-color)' />
          </IconButton>
        }
      </div>
      <div className="filter-options">
        <CustomDatePicker date={props.date} setDate={props.setDate} />
        <CustomDropDown
          items={categories.map((item) => item.text)}
          value={props.category === 'None' ? '' : props.category}
          setValue={(val) => props.setCategory(val || 'None')}
          placeholder="Select Category"
          width="13rem"
          menuWidth="14rem"
          align="right"
          compactIcon={<BiCategory size={20} />}
        />
      </div>

    </div>
  )
}

export default Header;