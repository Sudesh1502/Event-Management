import React from "react";
import { FaRegClock } from "react-icons/fa";
import './PickTime.css'

const TimePicker = ({
  value,
  onChange,
  min,
  max,
  showIcon = true,
  width = "100%",
}) => {
  return (
    <div className="timePickerWrapper" >
      {showIcon && <FaRegClock className="timeIcon" />}

      <input
        type="time"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        min={min}
        max={max}
        className={`input timeInput ${showIcon ? "withIcon" : ""}`}
      />
    </div>
  );
};

export default TimePicker;
