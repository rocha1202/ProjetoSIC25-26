import express from 'express';
const activityApp = express();
activityApp.use(express.json());


activityApp.get('/activity/health', (req, res) => res.json({ status: 'Activity Service running' }));


activityApp.listen(3003, () => console.log('Activity Service on port 3003'));c