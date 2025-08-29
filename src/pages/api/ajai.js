export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ reply: 'Method not allowed' });
  }

  try {
    const { messages } = req.body;

    // Get API key from environment variables
    const apiKey = process.env.GROQ_API_KEY || process.env.NEXU_API_KEY;

    if (!apiKey) {
      console.error('❌ Missing GROQ_API_KEY or NEXU_API_KEY');
      return res.status(500).json({ reply: 'API key not configured. Please check your environment variables.' });
    }

    // Validate messages format
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ reply: 'Invalid messages format. Expected array of message objects.' });
    }

    console.log('📤 Sending request to Groq API with messages:', messages.length);

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: messages,
        max_tokens: 1024,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Groq API error:', response.status, errorText);

      if (response.status === 401) {
        return res.status(500).json({ reply: 'Invalid API key. Please check your Groq API key.' });
      } else if (response.status === 429) {
        return res.status(429).json({ reply: 'Rate limit exceeded. Please try again later.' });
      } else {
        return res.status(response.status).json({ reply: `API error: ${response.status}` });
      }
    }

    const data = await response.json();
    console.log('✅ Groq API response received');

    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      console.warn('⚠️ No valid reply from Groq:', data);
      return res.status(500).json({ reply: 'The AI model returned an empty response. Please try again.' });
    }

    return res.status(200).json({ reply });

  } catch (error) {
    console.error('🔥 Server error:', error);
    return res.status(500).json({
      reply: 'Sorry, I encountered an error while processing your request. Please try again.'
    });
  }
}