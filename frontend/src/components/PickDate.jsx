import React from "react";
import DatePicker from "react-datepicker";
import './PickDate.css'
import { FaRegCalendarAlt } from "react-icons/fa";


const DateInput = React.forwardRef(
  ({ value, onClick, placeholder }, ref) => (
    <div className="dateInputWrapper" onClick={onClick}>
      <FaRegCalendarAlt className="dateIcon" />
      <input
        ref={ref}
        value={value || ""}
        readOnly
        placeholder="Pick date"
        className="input dateTimeInput withIcon"
      />
    </div>
  )
);



const PickDate = ({
  value,
  onChange,
  showTime = false,
  minDate,
  maxDate,
  placeholder = "Pick a date",
}) => {
  return (
    <DatePicker
      selected={value}
      onChange={(date) => onChange(date)}
      timeFormat="HH:mm"
      timeIntervals={15}
      dateFormat={"MMMM d, yyyy"}
      minDate={minDate}
      maxDate={maxDate}
      customInput={<DateInput/>}
    />
  );
};

export default PickDate;

