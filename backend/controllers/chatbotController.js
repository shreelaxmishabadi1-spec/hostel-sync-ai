const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'dummy_key');

exports.askChatbot = async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.json({ response: "AI functionality is currently disabled. Please add GEMINI_API_KEY to your environment variables." });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const context = `You are an AI assistant for HostelSync AI, a smart hostel management system. 
    You help students with queries about the hostel. Keep responses brief, friendly, and helpful. 
    If you don't know something specific, tell them to check their dashboard tabs (Leaves, Mess, Complaints).
    
    Student asks: "${message}"`;

    const result = await model.generateContent(context);
    const responseText = result.response.text();

    res.json({ response: responseText });
  } catch (err) {
    console.error('Chatbot error:', err);
    res.status(500).json({ error: 'Failed to process AI response' });
  }
};
