exports.notify = (event) => {
  console.log("🔔 Notification received:");
  console.log("Type:", event.type);
  console.log("Payload:", event.payload);
  console.log("--------------------------");
};
