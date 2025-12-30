// Registration data model
class Registration {
    constructor(id, activityId, userId, registrationDate) {
        this.id = id;   
        this.activityId = activityId;
        this.userId = userId;
        this.registrationDate = registrationDate;
    }   
}
module.exports = Registration;