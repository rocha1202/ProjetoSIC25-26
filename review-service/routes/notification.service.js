const axios = require("axios");

exports.send = async (type, payload) => {
  try {
    await axios.post("http://notification-service:3005/events", {
      type,
      payload
    });
  } catch {
    console.log("Notification service unavailable");
  }
};
