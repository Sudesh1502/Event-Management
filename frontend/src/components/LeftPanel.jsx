import { useState } from "react";
import "./LeftPanel.css";
import SelectDropdown from "./SelectDropdown";
import { users, timezones } from "./data.js";
import PickDate from "./PickDate.jsx";
import PickTime from "./PickTime.jsx";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfiles } from "../features/profileSlice.js";
import { createEvent, fetchEvents } from "../features/eventSlice.js";
import dayjs from "dayjs";
import Form from "./Form.jsx";

const LeftPanel = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("09:00");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectedTimeZone, setSelectedTimeZone] = useState(null);
  const [resetKey, setResetKey] = useState(0);


  return (
      <Form
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        startTime={startTime}
        setStartTime={setStartTime}
        endTime={endTime}
        setEndTime={setEndTime}
        selectedUsers={selectedUsers}
        setSelectedUsers={setSelectedUsers}
        selectedTimeZone={selectedTimeZone}
        setSelectedTimeZone={setSelectedTimeZone}
        resetKey={resetKey}
        setResetKey={setResetKey}
        create={true}
      />
      
  );
};

export default LeftPanel;
