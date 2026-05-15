import mongoose, { Schema, Document } from 'mongoose';
import validator from 'validator';

// Define the interface for TypeScript
export interface IJobRequest extends Document {
  title: string;
  description: string;
  category: string;
  location: string;
  contactName: string;
  contactEmail: string;
  status: 'Open' | 'In Progress' | 'Closed';
  createdAt: Date;
}

const JobRequestSchema = new Schema<IJobRequest>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Plumbing', 'Electrical', 'Painting', 'Joinery'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    contactName: {
      type: String,
      required: [true, 'Contact name is required'],
    },
    contactEmail: {
      type: String,
      required: [true, 'Contact email is required'],
      validate: {
        validator: (value: string) => validator.isEmail(value),
        message: 'Please provide a valid email address',
      },
    },
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Closed'],
      default: 'Open',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false, // we manually handle createdAt
  }
);

export default mongoose.model<IJobRequest>('JobRequest', JobRequestSchema);