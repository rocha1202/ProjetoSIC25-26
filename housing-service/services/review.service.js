const axios = require("axios");

exports.getReviews = async (housingId) => {
  try {
    const res = await axios.get(
      `http://review-service:3004/reviews/housing/${housingId}`
    );
    return res.data;
  } catch {
    return [];
  }
};
