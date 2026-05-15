import { Request, Response } from 'express';
import JobRequest, { IJobRequest } from '../models/JobRequest';

// @desc    Get all jobs with filters & search
// @route   GET /api/jobs
export const getJobs = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, status, search } = req.query;
    const filter: any = {};

    if (category && category !== 'all') filter.category = category;
    if (status && status !== 'all') filter.status = status;

    // Bonus: keyword search across title and description
    if (search && typeof search === 'string') {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const jobs = await JobRequest.find(filter).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
export const getJobById = async (req: Request, res: Response): Promise<void> => {
  try {
    const job = await JobRequest.findById(req.params.id);
    if (!job) {
      res.status(404).json({ message: 'Job not found' });
      return;
    }
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Create a new job
// @route   POST /api/jobs
export const createJob = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, category, location, contactName, contactEmail } = req.body;

    // Basic validation (Mongoose will also validate)
    if (!title || !description || !category || !location || !contactName || !contactEmail) {
      res.status(400).json({ message: 'All fields are required' });
      return;
    }

    const newJob = new JobRequest({
      title,
      description,
      category,
      location,
      contactName,
      contactEmail,
      status: 'Open', // default
    });

    const savedJob = await newJob.save();
    res.status(201).json(savedJob);
  } catch (error) {
    res.status(400).json({ message: 'Invalid data', error });
  }
};

// @desc    Update job status only
// @route   PATCH /api/jobs/:id
export const updateJobStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status } = req.body;
    if (!status || !['Open', 'In Progress', 'Closed'].includes(status)) {
      res.status(400).json({ message: 'Valid status (Open, In Progress, Closed) is required' });
      return;
    }

    const job = await JobRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!job) {
      res.status(404).json({ message: 'Job not found' });
      return;
    }
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
export const deleteJob = async (req: Request, res: Response): Promise<void> => {
  try {
    const job = await JobRequest.findByIdAndDelete(req.params.id);
    if (!job) {
      res.status(404).json({ message: 'Job not found' });
      return;
    }
    res.status(200).json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};