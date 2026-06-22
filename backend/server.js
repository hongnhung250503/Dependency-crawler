import express from 'express';
import mongoose from 'mongoose';
import urlRoutes from './routes/urlRoutes.js';
import configRoutes from './routes/configRoutes.js';
import cors from 'cors';

const app = express();
app.use(express.json());

// Kết nối MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/dependencyCrawler', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 60000,
});

mongoose.connection.on('connected', () => console.log('MongoDB connected successfully.'));
mongoose.connection.on('error', (err) => console.error(`MongoDB connection error: ${err.message}`));

app.use(cors());

// Sử dụng các routes
app.use('/api/url', urlRoutes);
app.use('/api/config', configRoutes);

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
