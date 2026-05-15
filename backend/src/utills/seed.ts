import mongoose from 'mongoose';
import dotenv from 'dotenv';
import JobRequest from '../models/JobRequest';

dotenv.config();

const sampleJobs = [
  {
    title: 'Fix leaking kitchen tap',
    description: 'The kitchen tap is dripping constantly, needs washer replacement.',
    category: 'Plumbing',
    location: 'Glasgow',
    contactName: 'John Smith',
    contactEmail: 'john@example.com',
    status: 'Open',
  },
  {
    title: 'Rewire living room lights',
    description: 'Old wiring causing flickering, need certified electrician.',
    category: 'Electrical',
    location: 'Edinburgh',
    contactName: 'Emma Brown',
    contactEmail: 'emma@example.com',
    status: 'In Progress',
  },
  {
    title: 'Paint bedroom walls',
    description: 'Two coats of white emulsion, approx 20 sqm.',
    category: 'Painting',
    location: 'Glasgow',
    contactName: 'Robert Wilson',
    contactEmail: 'robert@example.com',
    status: 'Open',
  },
  {
    title: 'Install custom cabinets',
    description: 'Kitchen cabinet installation, experienced joiner required.',
    category: 'Joinery',
    location: 'Aberdeen',
    contactName: 'Lisa Clark',
    contactEmail: 'lisa@example.com',
    status: 'Closed',
  },
  {
    title: 'Emergency boiler repair',
    description: 'No hot water, boiler pressure low.',
    category: 'Plumbing',
    location: 'Glasgow',
    contactName: 'Mike Davies',
    contactEmail: 'mike@example.com',
    status: 'Open',
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);
    await JobRequest.deleteMany(); // clear existing
    await JobRequest.insertMany(sampleJobs);
    console.log('✅ Database seeded with sample jobs');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedDB();