const axios = require("axios");

exports.send = async (type, payload) => {
  await axios.post("http://notification-service:3005/events", {
    type,
    payload
  });
};
