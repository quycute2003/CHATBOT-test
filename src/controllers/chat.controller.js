const axios = require('axios');

const sendMessage = async (req, res, next) => {
  try {
    const { user_input } = req.body;

    if (!user_input || typeof user_input !== 'string') {
      return res.status(400).json({
        success: false,
        error: "user_input is required and must be a string"
      });
    }

    const response = await axios.post(process.env.CHAT_URL, {
      user_input: user_input
    }, {
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    res.json({
      success: true,
      data: {
        user_input: user_input,
        bot_reply: response.data.reply,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Chatbot service error:', error.message);
    
    if (error.code === 'ECONNABORTED') {
      return res.status(408).json({
        success: false,
        error: "Chatbot service timeout. Please try again."
      });
    }
    
    if (error.response) {
      return res.status(error.response.status).json({
        success: false,
        error: `Chatbot service error: ${error.response.status} - ${error.response.statusText}`
      });
    } else if (error.request) {
      return res.status(503).json({
        success: false,
        error: "Chatbot service is currently unavailable. Please try again later."
      });
    } else {
      return res.status(500).json({
        success: false,
        error: "Internal server error while processing chat request"
      });
    }
  }
};

module.exports = {
  sendMessage
};
