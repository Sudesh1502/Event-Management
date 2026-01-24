import { useState } from "react";
import "./LeftPanel.css";
import SelectDropdown from "./SelectDropdown";
import { timezones } from "./data.js";
import PickDate from "./PickDate.jsx";
import PickTime from "./PickTime.jsx";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfiles } from "../features/profileSlice.js";
import { toast } from "react-hot-toast";
import { GrDocumentUpdate } from "react-icons/gr";
import {
  createEvent,
  fetchEvents,
  updateEvent,
} from "../features/eventSlice.js";

import dayjs from "dayjs";

const Form = ({
  width,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  startTime,
  setStartTime,
  endTime,
  setEndTime,
  selectedUsers,
  setSelectedUsers,
  selectedTimeZone,
  setSelectedTimeZone,
  resetKey,
  setResetKey,
  event,
  create,
  setShowUpdate,
  setShowEdit,
}) => {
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

  useEffect(() => {
    if (!event || !Array.isArray(event.profiles)) return;

    const matchedProfiles = users.filter((u) =>
      event.profiles.some((ep) =>
        typeof ep === "string" ? ep === u._id : ep._id === u._id,
      ),
    );

    setSelectedUsers(matchedProfiles);
    setSelectedTimeZone(event.eventTimezone);

    setStartDate(new Date(event.startTimeUTC));
    setStartTime(dayjs(event.startTimeUTC).format("HH:mm"));

    setEndDate(new Date(event.endTimeUTC));
    setEndTime(dayjs(event.endTimeUTC).format("HH:mm"));
  }, [event, users]);

  const submitHandler = async () => {
    if (!selectedProfile?._id) {
      toast.error("Please select a profile");
      return;
    }
    if (!endDate || !startDate || !selectedUsers.length || !selectedTimeZone) {
      toast.error("all feilds are required");
      return;
    }
    const resultAction = await dispatch(
      createEvent({
        profiles: selectedUsers.map((u) => u._id),
        timezone: selectedTimeZone || "Asia/Kolkata",
        startDate: dayjs(startDate).format("YYYY-MM-DD"),
        startTime,
        endDate: dayjs(endDate).format("YYYY-MM-DD"),
        endTime,
        userId: selectedProfile._id,
      }),
    );

    if (createEvent.fulfilled.match(resultAction)) {
      dispatch(fetchEvents(selectedProfile._id));
    }

    setEndTime("09:00");
    setStartTime("09:00");
    setEndDate(null);
    setStartDate(null);
    setSelectedUsers([]);
    setSelectedTimeZone("Asia/Calcutta");
    setResetKey((prev) => prev + 1);
    toast.success("Event created successfully");
  };

  // const updateHandler = async () => {
  //   if(!endDate || !startDate || !selectedUsers.length || !selectedTimeZone){
  //     toast.error("all feilds are required");
  //     return;
  //   }
  //   const result = await dispatch(
  //     updateEvent({
  //       id: event._id,
  //       data: {
  //         profiles: selectedUsers.map((u) => u._id),
  //         timezone: selectedTimeZone,
  //         startDate: dayjs(startDate).format("YYYY-MM-DD"),
  //         startTime,
  //         endDate: dayjs(endDate).format("YYYY-MM-DD"),
  //         endTime,
  //         userId: selectedProfile._id,
  //       },
  //     }),
  //   );

  //   if (updateEvent.fulfilled.match(result)) {
  //     dispatch(fetchEvents(selectedProfile._id));
  //     toast.success("Event updated successfully");
  //     setShowUpdate(null);
  //   }else{
  //     toast.error("Failed");
  //   }

  // };

  const updateHandler = async () => {
    if (!selectedProfile?._id) return;

    const data = {
      profiles: selectedUsers.map((u) => u._id),
      timezone: selectedTimeZone,
      userId: selectedProfile._id,
    };

    // only add time if user actually changed it
    if (
      dayjs(startDate).format("YYYY-MM-DD") !==
        dayjs(event.startTimeUTC).format("YYYY-MM-DD") ||
      startTime !== dayjs(event.startTimeUTC).format("HH:mm")
    ) {
      data.startDate = dayjs(startDate).format("YYYY-MM-DD");
      data.startTime = startTime;
    }

    if (
      dayjs(endDate).format("YYYY-MM-DD") !==
        dayjs(event.endTimeUTC).format("YYYY-MM-DD") ||
      endTime !== dayjs(event.endTimeUTC).format("HH:mm")
    ) {
      data.endDate = dayjs(endDate).format("YYYY-MM-DD");
      data.endTime = endTime;
    }

    const result = await dispatch(
      updateEvent({
        id: event._id,
        data,
      }),
    );

    if (updateEvent.fulfilled.match(result)) {
      dispatch(fetchEvents(selectedProfile._id));
      setShowUpdate(null);
    }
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
    <div className="card" style={{ width }}>
      <h1 className="title">{create ? `Create Event` : `Update Event`}</h1>

      <div className="form">
        <div className="field">
          <label className="label">Profiles</label>

          <SelectDropdown
            key={`profiles-${resetKey}`}
            data={users}
            name={"Select users"}
            multiselect={true}
            showAddProfile={true}
            width="100%"
            onChange={setSelectedUsers}
            value={selectedUsers}
          />
        </div>

        <div className="field">
          <label className="label">Timezone</label>

          <SelectDropdown
            key={`timezone-${resetKey}`}
            data={formatted}
            name="Time zone"
            multiselect={false}
            showAddProfile={false}
            width="100%"
            value={
              selectedTimeZone
                ? { name: selectedTimeZone }
                : { name: event?.eventTimezone }
            }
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
        {create ? (
          <button className="btn" onClick={submitHandler}>
            + Create Event
          </button>
        ) : (
          <div className="upDateCancel">
            <button className="btn updatebtn" onClick={updateHandler}>
              <GrDocumentUpdate />
              &nbsp; Update Event
            </button>
            <button
              className="btn cancelbtn"
              onClick={(e) => {
                e.preventDefault();
                setShowEdit(false);
                setShowUpdate(false);
              }}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Form;
