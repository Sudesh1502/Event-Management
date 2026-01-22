import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import timezone from "dayjs/plugin/timezone.js";

dayjs.extend(utc);
dayjs.extend(timezone);

export function convertToUTC(date, time, tz) {
  return dayjs.tz(`${date} ${time}`, tz).utc().toDate();
}

export function convertFromUTC(utcDate, tz) {
  return dayjs.utc(utcDate).tz(tz).format("YYYY-MM-DD HH:mm");
}
