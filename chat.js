import express from 'express';
import logger from '../utils/logger.js';

const router = express.Router();

/**
 * Analyze sentiment from AI response text
 * @param {string} text - The response text to analyze
 * @returns {Object} - { sentiment, confidence, reasoning }
 */
function analyzeSentiment(text) {
  const lowerText = text.toLowerCase();
  
  // Define sentiment indicators
  const sentimentPatterns = {
    happy: {
      words: ['happy', 'great', 'wonderful', 'excellent', 'love', 'amazing', 'fantastic', 'brilliant', 'awesome', 'delighted', 'thrilled', '😊', '😄', '🎉'],
      score: 0,
    },
    sad: {
      words: ['sad', 'sorry', 'unfortunate', 'difficult', 'struggle', 'pain', 'hurt', 'disappointed', 'depressed', '😢', '😞'],
      score: 0,
    },
    angry: {
      words: ['angry', 'frustrated', 'furious', 'outraged', 'upset', 'irritated', 'annoyed', '😠', '😤'],
      score: 0,
    },
    confused: {
      words: ['confused', 'unclear', 'uncertain', 'unsure', 'puzzled', 'bewildered', '🤔', '❓'],
      score: 0,
    },
  };

  // Count sentiment word occurrences
  Object.keys(sentimentPatterns).forEach((sentiment) => {
    sentimentPatterns[sentiment].words.forEach((word) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      const matches = lowerText.match(regex);
      if (matches) {
        sentimentPatterns[sentiment].score += matches.length;
      }
    });
  });

  // Determine dominant sentiment
  let dominantSentiment = 'neutral';
  let maxScore = 0;
  let totalScore = 0;

  Object.keys(sentimentPatterns).forEach((sentiment) => {
    totalScore += sentimentPatterns[sentiment].score;
    if (sentimentPatterns[sentiment].score > maxScore) {
      maxScore = sentimentPatterns[sentiment].score;
      dominantSentiment = sentiment;
    }
  });

  // Calculate confidence (0-100)
  const confidence = totalScore > 0 ? Math.min(Math.round((maxScore / totalScore) * 100), 100) : 0;

  // Generate reasoning
  let reasoning = '';
  if (dominantSentiment === 'happy') {
    reasoning = 'Response contains positive language and optimistic tone';
  } else if (dominantSentiment === 'sad') {
    reasoning = 'Response expresses empathy and acknowledges difficulties';
  } else if (dominantSentiment === 'angry') {
    reasoning = 'Response conveys frustration or strong disagreement';
  } else if (dominantSentiment === 'confused') {
    reasoning = 'Response indicates uncertainty or lack of clarity';
  } else {
    reasoning = 'Response maintains neutral, balanced tone';
  }

  return {
    sentiment: dominantSentiment,
    confidence,
    reasoning,
  };
}

/**
 * POST /chat/send
 * Send a message and get AI response with sentiment analysis
 * For authenticated users
 */
router.post('/send', async (req, res) => {
  const { message, conversationId, userApiKey } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'message is required' });
  }

  // Prepare the message for the integrated AI stream endpoint
  const messagePayload = JSON.stringify([{ type: 'text', text: message }]);

  // Determine which API key to use
  const apiKeyToUse = userApiKey || process.env.INTEGRATED_AI_API_KEY;

  if (!apiKeyToUse) {
    throw new Error('No API key available for AI request');
  }

  // Call the integrated AI stream endpoint
  const streamResponse = await fetch('http://localhost:3001/hcgi/api/integrated-ai/stream', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKeyToUse}`,
    },
    body: JSON.stringify({
      message: messagePayload,
      conversationId,
    }),
  });

  if (!streamResponse.ok) {
    throw new Error(`AI stream request failed: ${streamResponse.status} ${streamResponse.statusText}`);
  }

  // Collect the streamed response
  let fullResponse = '';
  const reader = streamResponse.body.getReader();
  const decoder = new TextDecoder();

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      fullResponse += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }

  // Parse SSE events and extract text content
  const lines = fullResponse.split('\n');
  let aiResponseText = '';
  lines.forEach((line) => {
    if (line.startsWith('data: ')) {
      try {
        const data = JSON.parse(line.slice(6));
        if (data.type === 'text' && data.text) {
          aiResponseText += data.text;
        }
      } catch (e) {
        // Skip parsing errors for individual events
      }
    }
  });

  // Analyze sentiment of the response
  const sentimentAnalysis = analyzeSentiment(aiResponseText);

  logger.info(`Chat message processed - Sentiment: ${sentimentAnalysis.sentiment}`);

  res.json({
    response: aiResponseText,
    sentiment: sentimentAnalysis.sentiment,
    confidence: sentimentAnalysis.confidence,
    reasoning: sentimentAnalysis.reasoning,
  });
});

/**
 * POST /chat/send-guest
 * Send a message as a guest user with API key
 * Returns AI response with sentiment analysis
 */
router.post('/send-guest', async (req, res) => {
  const { message, userApiKey } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'message is required' });
  }

  if (!userApiKey) {
    return res.status(400).json({ error: 'userApiKey is required for guest mode' });
  }

  // Prepare the message for the integrated AI stream endpoint
  const messagePayload = JSON.stringify([{ type: 'text', text: message }]);

  // Call the integrated AI stream endpoint with guest API key
  const streamResponse = await fetch('http://localhost:3001/hcgi/api/integrated-ai/stream', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${userApiKey}`,
    },
    body: JSON.stringify({
      message: messagePayload,
    }),
  });

  if (!streamResponse.ok) {
    throw new Error(`AI stream request failed: ${streamResponse.status} ${streamResponse.statusText}`);
  }

  // Collect the streamed response
  let fullResponse = '';
  const reader = streamResponse.body.getReader();
  const decoder = new TextDecoder();

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      fullResponse += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }

  // Parse SSE events and extract text content
  const lines = fullResponse.split('\n');
  let aiResponseText = '';
  lines.forEach((line) => {
    if (line.startsWith('data: ')) {
      try {
        const data = JSON.parse(line.slice(6));
        if (data.type === 'text' && data.text) {
          aiResponseText += data.text;
        }
      } catch (e) {
        // Skip parsing errors for individual events
      }
    }
  });

  // Analyze sentiment of the response
  const sentimentAnalysis = analyzeSentiment(aiResponseText);

  logger.info(`Guest chat message processed - Sentiment: ${sentimentAnalysis.sentiment}`);

  res.json({
    response: aiResponseText,
    sentiment: sentimentAnalysis.sentiment,
    confidence: sentimentAnalysis.confidence,
    reasoning: sentimentAnalysis.reasoning,
  });
});

export default router;