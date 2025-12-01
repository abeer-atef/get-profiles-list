import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { addSampleData, UserProfile } from './models/profile.model';


dotenv.config();

const app = express();
app.use(express.static('images'));

app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI!)
  .then(() => {
    console.log('MongoDB connected successfully');
    // Note: Run addSampleData() only once, then comment it out
    //addSampleData();
  })
  .catch((err) => {
    console.error(' MongoDB connection error:');
    console.error('Error message:', err.message);
  });

mongoose.connection.on('error', (err) => {
  console.error('MongoDB error:', err);
});

// Routes
// GET all user profiles
app.get('/api/profiles', async (req, res) => {
  try {
    const profiles = await UserProfile.find();
    if (profiles.length === 0) {
      return res.status(404).json({ message: 'No profiles found' });
    }
    return res.json(profiles);
  } catch (error) {
    console.error('Error fetching profiles:', error);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Start server
const PORT = process.env.PORT!;

app.listen(PORT, () => {
  console.log(`\n Server is running on port ${PORT}`);

});