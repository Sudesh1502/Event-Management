import dayjs from "dayjs";

export const formatEventLog = (log) => {
  const messages = [];
  const { oldData, newData } = log;

  if (JSON.stringify(oldData.profiles) !== JSON.stringify(newData.profiles)) {
    messages.push(`Profiles changed to: ${newData.profiles.join(", ")}`);
  }

  if (
    new Date(oldData.startTimeUTC).getTime() !==
    new Date(newData.startTimeUTC).getTime()
  ) {
    messages.push("Start date/time updated");
  }

  if (
    new Date(oldData.endTimeUTC).getTime() !==
    new Date(newData.endTimeUTC).getTime()
  ) {
    messages.push("End date/time updated");
  }

  if (oldData.eventTimezone !== newData.eventTimezone) {
    messages.push(`Timezone changed to ${newData.eventTimezone}`);
  }

  return {
    time:  dayjs.utc(log.updatedAtUTC).toISOString(),
    messages,
    changedBy: log.changedBy?.name || "System",
  };
};







