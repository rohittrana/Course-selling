import express from 'express';
import dotenv from 'dotenv';
import connectDB from './db/db.js';

dotenv.config();

const app = express();

const port = process.env.PORT || 3000;
const mongos = process.env.MONGO_URI;

app.get('/', (req, res) => {
  res.send("hey there this is my home call");
});

connectDB();

app.listen(port, () => {
  console.log(`hey there server is running on port ${port}`);
});
