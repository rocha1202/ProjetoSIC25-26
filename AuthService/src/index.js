import express from 'express';
const app = express();
app.use(express.json());


app.get('/auth/health', (req, res) => res.json({ status: 'Auth Service running' }));


app.listen(3001, () => console.log('Auth Service on port 3001'));