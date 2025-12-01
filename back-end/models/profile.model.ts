import mongoose from "mongoose";

// User Profile Schema
interface IUserProfile {
  name: string;
  email: string;
  bio: string;
  photo: string;
}

const userProfileSchema = new mongoose.Schema<IUserProfile>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  bio: { type: String, required: true },
  photo: { type: String, required: true , default: 'http://localhost:3000/img1.jpg' }
});

const UserProfile = mongoose.model<IUserProfile>('UserProfile', userProfileSchema);

// Add sample data to database
async function addSampleData() {
  try {
    const sampleProfiles = [
      {
        name: 'Sarah Johnson',
        email: 'sarah.johnson@example.com',
        bio: 'Full-stack developer passionate about creating intuitive user experiences. Love hiking and photography in my free time.',
      },
      {
        name: 'Michael Chen',
        email: 'michael.chen@example.com',
        bio: 'Product designer with 5 years of experience in UX/UI. Coffee enthusiast and avid reader of sci-fi novels.',
      },
      {
        name: 'Emily Rodriguez',
        email: 'emily.rodriguez@example.com',
        bio: 'Data scientist specializing in machine learning. Enjoys cooking international cuisines and playing guitar.',
      },
      {
        name: 'James Williams',
        email: 'james.williams@example.com',
        bio: 'DevOps engineer focused on cloud infrastructure. Fitness enthusiast and amateur photographer.',
      },
      {
        name: 'Aisha Patel',
        email: 'aisha.patel@example.com',
        bio: 'Frontend developer who loves creating beautiful animations. Part-time yoga instructor and travel blogger.',
      },
      {
        name: 'David Kim',
        email: 'david.kim@example.com',
        bio: 'Cybersecurity analyst protecting digital assets. Enjoys playing chess and learning new languages.',
      }
    ];
    
    await UserProfile.insertMany(sampleProfiles);
    console.log(' Sample data added successfully');
  } catch (error) {
    console.error('Error adding data:', error);
  }
}

export { UserProfile, addSampleData };