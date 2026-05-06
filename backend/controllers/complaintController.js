const Complaint = require('../models/Complaint');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'dummy_key');

exports.createComplaint = async (req, res) => {
  try {
    const { category, description, images } = req.body;

    // Use Gemini AI to determine priority
    let priority = 'low';
    try {
      if (process.env.GEMINI_API_KEY) {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `Categorize the priority of this hostel complaint as 'high', 'medium', or 'low'. Respond with ONLY ONE WORD (high, medium, or low). The complaint is: Category: ${category}, Description: ${description}`;
        const result = await model.generateContent(prompt);
        const responseText = result.response.text().trim().toLowerCase();
        if (['high', 'medium', 'low'].includes(responseText)) {
          priority = responseText;
        }
      }
    } catch (aiErr) {
      console.error('Gemini AI error:', aiErr);
    }

    const complaint = new Complaint({
      studentId: req.user.userId,
      category,
      description,
      priority,
      images
    });

    await complaint.save();
    res.status(201).json(complaint);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getComplaints = async (req, res) => {
  try {
    if (req.user.role === 'student') {
      const complaints = await Complaint.find({ studentId: req.user.userId }).sort({ createdAt: -1 });
      return res.json(complaints);
    }
    // Admin, Warden can see all
    const complaints = await Complaint.find().populate('studentId', 'name roomNumber').sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, resolutionNote } = req.body;

    const updateData = { status, resolutionNote };
    if (status === 'resolved') {
      updateData.resolutionTime = new Date();
    }

    const complaint = await Complaint.findByIdAndUpdate(id, updateData, { new: true });
    
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });
    
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
