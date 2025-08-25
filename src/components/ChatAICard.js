// filepath: c:\GitHubRepo\HealthTrackerFE\healthtrackerfe\src\components\ChatAICard.js
import React, { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, CircularProgress } from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';

const OPENROUTER_API = "https://openrouter.ai/api/v1/chat/completions";

const ChatAICard = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const userMsg = { role: "user", content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);

    try {
      const res = await fetch(OPENROUTER_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer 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" // <-- Add your key here
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages: newMessages,
          max_tokens: 200,
          temperature: 0.7
        })
      });
      const data = await res.json();
      const aiMsg = data.choices?.[0]?.message?.content || "No response.";
      setMessages([...newMessages, { role: "assistant", content: aiMsg }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "Error connecting to AI." }]);
    }
    setInput('');
    setLoading(false);
  };

  return (
    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
      <Paper elevation={6} sx={{ p: 4, borderRadius: 4, width: '100%', maxWidth: 500, background: 'linear-gradient(135deg, #fffde4 0%, #e0f7fa 100%)', textAlign: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
          <SmartToyIcon sx={{ fontSize: 40, color: "#1976d2", mr: 1 }} />
          <Typography variant="h5" fontWeight={700} color="#1976d2">
            AI Chat (Free)
          </Typography>
        </Box>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
          Chat with a free AI model!
        </Typography>
        <Box sx={{ minHeight: 120, maxHeight: 200, overflowY: 'auto', mb: 2, background: '#f5f7fa', borderRadius: 2, p: 2 }}>
          {messages.map((msg, idx) => (
            <Typography key={idx} align={msg.role === "user" ? "right" : "left"} sx={{ mb: 1, color: msg.role === "user" ? "#1976d2" : "#388e3c" }}>
              <b>{msg.role === "user" ? "You" : "AI"}:</b> {msg.content}
            </Typography>
          ))}
        </Box>
        <TextField
          label="Type your message..."
          value={input}
          onChange={e => setInput(e.target.value)}
          fullWidth
          multiline
          minRows={2}
          sx={{ mb: 2, background: '#fff', borderRadius: 2 }}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleSend}
          disabled={loading || !input.trim()}
          sx={{ fontWeight: 600, mb: 2 }}
          fullWidth
        >
          {loading ? <CircularProgress size={24} /> : 'Send'}
        </Button>
      </Paper>
    </Box>
  );
};

export default ChatAICard;

// Add to CARD_OPTIONS
// { key: 'chatai', label: 'AI Chat', icon: <SmartToyIcon /> } // <-- Example usage, not valid here

// import ChatAICard from './components/ChatAICard';
// // ...
// <Box sx={{ display: selectedCard === 'chatai' ? 'block' : 'none', width: '100%' }}>
//   <ChatAICard />
// </Box>