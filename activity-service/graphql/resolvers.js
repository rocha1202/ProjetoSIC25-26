const activities = require("../data/activity.js");
const registrations = require("../data/registrations.js");
const reviewService = require("../services/review.service.js");
const notification = require("../services/notification.service.js");

module.exports = {
  Query: {
    activities: () =>
      activities.filter(a => a.status === "APPROVED"),

    activity: async (_, { id }) => {
      const activity = activities.find(a => a.id == id);
      if (!activity) return null;

      const reviews = await reviewService.getReviews(id);
      return { ...activity, reviews };
    },

    myRegistrations: (_, __, { user }) =>
      registrations.filter(r => r.userId === user.id)
  },

  Mutation: {
    createActivity: (_, data, { user }) => {
      if (user.role !== "AT") throw new Error("Forbidden");

      const activity = {
        id: activities.length + 1,
        ...data,
        status: "DRAFT",
        ownerId: user.id
      };

      activities.push(activity);
      return activity;
    },

    submitActivity: (_, { id }, { user }) => {
      const activity = activities.find(a => a.id == id);
      activity.status = "PENDING";
      return activity;
    },

    approveActivity: (_, { id }, { user }) => {
      if (user.role !== "ADMIN") throw new Error("Forbidden");

      const activity = activities.find(a => a.id == id);
      activity.status = "APPROVED";
      return activity;
    },

    registerActivity: async (_, { activityId }, { user }) => {
      const reg = {
        id: registrations.length + 1,
        activityId,
        userId: user.id
      };

      registrations.push(reg);
      await notification.send("ACTIVITY_REGISTERED", reg);
      return reg;
    },

    cancelRegistration: (_, { id }, { user }) => {
      const index = registrations.findIndex(
        r => r.id == id && r.userId === user.id
      );
      registrations.splice(index, 1);
      return true;
    }
  }
};
