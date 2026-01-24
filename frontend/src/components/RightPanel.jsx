import React, { useEffect, useState } from "react";
import "./RightPanel.css";
import { HiUsers } from "react-icons/hi2";
import { FaRegCalendar, FaRegClock } from "react-icons/fa6";
import SelectDropdown from "./SelectDropdown";
import { timezones } from "./data.js";
import { useDispatch, useSelector } from "react-redux";
import { clearEvents, fetchEvents } from "../features/eventSlice.js";
import { setSelectedTimezone } from "../features/profileSlice";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import Modal from "./Modal.jsx";
import Form from "./Form.jsx";
import EventLog from "./EventLog.jsx";
import { FaEdit } from "react-icons/fa";
import { LuLogs } from "react-icons/lu";

dayjs.extend(utc);
dayjs.extend(timezone);

const RightPanel = () => {
  const [showEdit, setShowEdit] = useState(false);
  const [showLog, setShowLog] = useState(false);
  const [editEvent, setEditEvent] = useState(null);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("09:00");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectedTimeZone, setSelectedTimeZone] = useState(null);
  const [resetKey, setResetKey] = useState(0);
  const selectedTimezone = useSelector(
    (state) => state.profiles.selectedTimezone,
  );

  const dispatch = useDispatch();

  const selectedProfile = useSelector(
    (state) => state.profiles.selectedProfile,
  );

  const { list: events, loading, error } = useSelector((state) => state.events);

  useEffect(() => {
    if (!selectedProfile?._id) {
      dispatch(clearEvents());
      return;
    }

    dispatch(clearEvents());
    dispatch(fetchEvents(selectedProfile._id));
  }, [selectedProfile?._id, dispatch]);

  const formatted = timezones.map((tz) => ({
    name: tz,
  }));

  const formatDate = (utcDate, tz) => {
    if (!utcDate) return "";
    return dayjs.utc(utcDate).tz(tz).format("DD MMM YYYY");
  };

  const formatTime = (utcDate, tz) => {
    if (!utcDate) return "";
    return dayjs.utc(utcDate).tz(tz).format("hh:mm A");
  };
  const formatDateTime = (utcDate, tz) => {
    if (!utcDate) return "";
    return dayjs(utcDate).tz(tz).format("DD MMM YYYY, hh:mm A");
  };

  const formatProfiles = (profiles, maxLength = 15) => {
    if (!Array.isArray(profiles)) return "";

    const text = profiles
      .map((p) => p?.name)
      .filter(Boolean)
      .join(", ");

    return text.length > maxLength ? text.slice(0, 13) + "..." : text;
  };

  return (
    <div className="card">
      <h1 className="title">Events</h1>
      <div className="form">
        <div className="field">
          <label className="label">Timezone</label>

          <SelectDropdown
            data={formatted}
            name={selectedTimezone}
            multiselect={false}
            showAddProfile={false}
            width="100%"
            onChange={(tz) => dispatch(setSelectedTimezone(tz?.name))}
          />
        </div>
      </div>

      <div className="cardContainer">
        <div className="cardBox">
          {selectedProfile && !loading && events.length === 0 && (
            <div className="emptyState">
              <p>No events found...</p>
            </div>
          )}
          {!selectedProfile ? (
            <div className="">
              <h1 className="">Events</h1>
              <p>Please select a profile to view events.</p>
            </div>
          ) : (
            events?.map((event, index) => {
              return (
                <div className="cards cradWrapper" key={index}>
                  <div className="eventUser">
                    <HiUsers />
                    <span>
                      <strong>{formatProfiles(event?.profiles)}</strong>
                    </span>
                  </div>

                  <div className="startDateTime">
                    <FaRegCalendar />
                    <div className="startContain">
                      <div className="startDate">
                        <strong>Start Date:</strong>{" "}
                        {formatDate(
                          event.startTimeUTC,
                          selectedTimezone || selectedProfile?.timezone,
                        )}
                      </div>

                      <div className="startTime">
                        <FaRegClock />

                        {formatTime(
                          event.startTimeUTC,
                          selectedTimezone || selectedProfile?.timezone,
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="endDateTime">
                    <FaRegCalendar />
                    <div className="endContain">
                      <div className="endDate">
                        <strong>End Date:</strong>{" "}
                        {formatDate(
                          event.endTimeUTC,
                          selectedTimezone || selectedProfile?.timezone,
                        )}
                      </div>
                      <div className="endTime">
                        <FaRegClock />

                        {formatTime(
                          event.endTimeUTC,
                          selectedTimezone || selectedProfile?.timezone,
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="">
                    <hr />
                  </div>
                  <div className="created">
                    Created{" "}
                    {formatDateTime(
                      event?.createdAtUTC,
                      selectedTimezone || selectedProfile?.timezone,
                    )}
                  </div>
                  <div className="updated">
                    Updated{" "}
                    {formatDateTime(
                      event?.updatedAtUTC,
                      selectedTimezone || selectedProfile?.timezone,
                    )}
                  </div>

                  <div className="">
                    <hr />
                  </div>
                  <div className="editUpdatContainter">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        setEditEvent(event);
                        setShowEdit(true);
                      }}
                    >
                      <FaEdit /> Edit
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        setEditEvent(event);
                        setShowLog(true);
                      }}
                    >
                      <LuLogs /> View Logs
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      {!!editEvent && (
        <Modal
          showUpdate={!!editEvent}
          setShowUpdate={() => setEditEvent(null)}
        >
          {!showLog && showEdit && (
            <Form
              width="35rem"
              setShowEdit={setShowEdit}
              event={editEvent}
              setShowUpdate={() => setEditEvent(null)}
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
              create={false}
            />
          )}
        </Modal>
      )}

      {showLog && (
        <Modal>
          <EventLog
            showLog={showLog}
            setShowLog={setShowLog}
            setShowUpdate={() => setEditEvent(null)}
            editEvent={editEvent}
          />
        </Modal>
      )}
    </div>
  );
};

export default RightPanel;
