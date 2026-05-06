const MessFeedback = require('../models/MessFeedback');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'dummy_key');

exports.createFeedback = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    let sentiment = 'neutral';
    if (comment && process.env.GEMINI_API_KEY) {
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `Analyze the sentiment of this mess food feedback: "${comment}". Reply with ONLY ONE WORD: positive, negative, or neutral.`;
        const result = await model.generateContent(prompt);
        const responseText = result.response.text().trim().toLowerCase();
        if (['positive', 'negative', 'neutral'].includes(responseText)) {
          sentiment = responseText;
        }
      } catch (aiErr) {
        console.error('Gemini AI error:', aiErr);
      }
    } else {
      if (rating >= 4) sentiment = 'positive';
      else if (rating <= 2) sentiment = 'negative';
    }

    const feedback = new MessFeedback({
      studentId: req.user.userId,
      rating,
      comment,
      sentiment
    });

    await feedback.save();
    res.status(201).json(feedback);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getFeedbackStats = async (req, res) => {
  try {
    const feedbacks = await MessFeedback.find().populate('studentId', 'name');
    
    // Calculate stats
    const total = feedbacks.length;
    let sumRating = 0;
    let positive = 0, negative = 0, neutral = 0;

    feedbacks.forEach(f => {
      sumRating += f.rating;
      if (f.sentiment === 'positive') positive++;
      else if (f.sentiment === 'negative') negative++;
      else neutral++;
    });

    const averageRating = total > 0 ? (sumRating / total).toFixed(1) : 0;

    res.json({
      averageRating,
      totalReviews: total,
      sentimentDistribution: { positive, negative, neutral },
      feedbacks: feedbacks.slice(0, 50) // Return latest 50
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
