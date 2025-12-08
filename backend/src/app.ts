import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import postRoutes from './routes/post.route';  // Remove .js
import cors from 'cors'
dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(cors())
app.use('/posts', postRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server is running on port:", PORT);
});