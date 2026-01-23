import { useState } from "react";
import "./LeftPanel.css";
import SelectDropdown from "./SelectDropdown";
import { users, timezones } from "./data.js";
import PickDate from "./PickDate.jsx";
import PickTime from "./PickTime.jsx";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfiles } from "../features/profileSlice.js";
import { createEvent } from "../features/eventSlice.js";
import dayjs from "dayjs";

const LeftPanel = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("09:00");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectedTimeZone, setSelectedTimeZone] = useState(null);
  const [form, setForm] = useState({
    profiles: [],
    timezone: "Asia/Kolkata",
    startDate: "",
    startTime: "",
    endDate: "",
    endTime: "",
  });

  const dispatch = useDispatch();
  const formatted = timezones.map((tz) => ({
    name: tz,
  }));
  const {
    list: users,
    selectedProfile,
    loading,
  } = useSelector((state) => state.profiles);

  const submitHandler = () => {
    dispatch(
      createEvent({
        ...form,

        startDate: dayjs(startDate).format("YYYY-MM-DD"),
        endDate: dayjs(endDate).format("YYYY-MM-DD"),

        userId: selectedProfile._id,
      }),
    );
    setEndTime("09:00");
    setStartTime("09:00");
    setEndDate(null);
    setStartDate(null);
    setSelectedUsers([]);
    setSelectedTimeZone("null");
  };

  useEffect(() => {
    dispatch(fetchProfiles());
  }, [dispatch]);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      profiles: selectedUsers.map((u) => u._id),
      timezone: selectedTimeZone,
      startDate,
      startTime,
      endDate,
      endTime,
    }));
  }, [
    selectedProfile,
    selectedUsers,
    selectedTimeZone,
    startDate,
    startTime,
    endDate,
    endTime,
  ]);

  return (
    <div className="card">
      <h1 className="title">Create Event</h1>

      <div className="form">
        <div className="field">
          <label className="label">Profiles</label>

          {/* Profile  component yaha pe */}
          <SelectDropdown
            data={users}
            name={"Select users"}
            multiselect={true}
            showAddProfile={true}
            width="100%"
            onChange={setSelectedUsers}
          />
        </div>

        <div className="field">
          <label className="label">Timezone</label>

          <SelectDropdown
            data={formatted}
            name="Time zone"
            multiselect={false}
            showAddProfile={false}
            width="100%"
            onChange={(tz) => setSelectedTimeZone(tz?.name)}
          />
        </div>

        <div className="field">
          <label className="label">Start Date & Time</label>
          <div className="row">
            <div className="dateWrapper">
              <PickDate
                value={startDate}
                minDate={new Date()}
                onChange={setStartDate}
                placeholder="Pick start date"
              />
            </div>

            <div className="small TimeWrapper">
              <PickTime value={startTime} onChange={setStartTime} />
            </div>
          </div>
        </div>

        <div className="field">
          <label className="label">End Date & Time</label>
          <div className="row">
            <div className="dateWrapper">
              <PickDate
                value={endDate}
                minDate={startDate}
                onChange={setEndDate}
                placeholder="Pick start date"
              />
            </div>

            <div className="small TimeWrapper">
              <PickTime value={endTime} onChange={setEndTime} min={startTime} />
            </div>
          </div>
        </div>

        <button className="btn" onClick={submitHandler}>
          + Create Event
        </button>
      </div>
    </div>
  );
};

export default LeftPanel;
