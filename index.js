import express from 'express';
import urlRoutes from './routes/urlRoutes.js';
import {connectDB} from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

connectDB();

app.use('/api/url', urlRoutes);


app.get("/", (req, res) => {
  res.send("API Running...");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
