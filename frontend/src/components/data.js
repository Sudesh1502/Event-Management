export const users = [
  { _id: "65f101a1b2c3d4e5f601", name: "Anuj", timezone: "Asia/Kolkata" },
  { _id: "65f101a1b2c3d4e5f602", name: "Alpha", timezone: "America/New_York" },
  { _id: "65f101a1b2c3d4e5f603", name: "Beta", timezone: "Europe/London" },
  { _id: "65f101a1b2c3d4e5f604", name: "Charlie", timezone: "Asia/Dubai" },
  { _id: "65f101a1b2c3d4e5f605", name: "Delta", timezone: "Asia/Tokyo" },
  { _id: "65f101a1b2c3d4e5f606", name: "Ethan", timezone: "Australia/Sydney" },
  { _id: "65f101a1b2c3d4e5f607", name: "Farhan", timezone: "Asia/Karachi" },
  { _id: "65f101a1b2c3d4e5f608", name: "Gaurav", timezone: "Asia/Kolkata" },
  { _id: "65f101a1b2c3d4e5f609", name: "Hitesh", timezone: "America/Los_Angeles" },
  { _id: "65f101a1b2c3d4e5f610", name: "Isha", timezone: "Europe/Paris" }
];

export const timezones = Intl.supportedValuesOf("timeZone");
console.log(timezones);