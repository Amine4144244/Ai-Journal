const axios = require('axios');

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000/ai';

const analyzeText = async (text) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/analyze`, { text });
    return response.data;
  } catch (err) {
    console.error('AI analysis failed:', err.message);
    throw new Error('AI analysis failed');
  }
};

module.exports = {
  analyzeText,
};