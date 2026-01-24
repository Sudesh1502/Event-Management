import React, { useEffect } from "react";
import "./EventLog.css";
import { RxCross2 } from "react-icons/rx";
import { fetchEventLogs } from "../features/eventSlice";
import { formatEventLog } from "../utils/helper.js";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
const EventLog = ({ showLog, setShowLog, setShowUpdate, editEvent }) => {
  const dispatch = useDispatch();
  const { logs, logsLoading } = useSelector((state) => state.events);
  useEffect(() => {
    if (!editEvent?._id || !showLog) return;

    dispatch(fetchEventLogs(editEvent._id));
  }, [editEvent?._id, showLog, dispatch]);

  const selectedTimeZone = useSelector(
    (state) => state.profiles.selectedTimezone,
  );

  const formatDateTime = (Date) => {
    //   if (Date) return "";
    return dayjs(Date).tz(selectedTimeZone).format("DD MMM YYYY, hh:mm A");
  };

  return (
    <div className="eventLog">
      <div className="logHeading">
        <h1 className="heading">Event Update Hostory</h1>
        <div
          className="cross"
          onClick={(e) => {
            e.preventDefault();
            setShowLog(false);
            setShowUpdate(false);
          }}
        >
          <RxCross2 className="iconCross" />
        </div>
      </div>

      <div className="eventLogWrapper">
        {logsLoading && <p>Loading logs...</p>}

        
          
    

        {!logsLoading && logs ? 
          logs?.map((log) => {
            const formatted = formatEventLog(log);

            return formatted.messages.map((msg, index) => (
              <div className="event" key={`${log._id}-${index}`}>
                <div className="updatedAt">
                  {/* <FiClock /> */}
                  <span>{formatDateTime(formatted.time)}</span>
                </div>

                <div className="changedValue">{msg}</div>
              </div>
            ));
          })
        : <p className="noLogs">No events found</p>
        }
      </div>
    </div>
  );
};

export default EventLog;
