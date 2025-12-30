const axios = require("axios");

exports.getReviews = async (activityId) => {
  try {
    const res = await axios.get(
      `http://review-service:3004/reviews/activity/${activityId}`
    );
    return res.data;
  } catch {
    return [];
  }
};
