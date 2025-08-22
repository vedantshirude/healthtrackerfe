// filepath: c:\GitHubRepo\HealthTrackerFE\healthtrackerfe\src\components\ChatAICard.js
import React, { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, CircularProgress, Avatar } from '@mui/material';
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
          "Authorization": "Bearer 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" // Replace with your actual key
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
      <Paper elevation={6} sx={{
        p: { xs: 2, sm: 4 },
        borderRadius: 4,
        width: '100%',
        maxWidth: 500,
        background: 'linear-gradient(135deg, #fffde4 0%, #e0f7fa 100%)',
        textAlign: 'center',
        mx: 'auto'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: "#1976d2", mr: 2 }}>
            <SmartToyIcon sx={{ fontSize: 32, color: "#fff" }} />
          </Avatar>
          <Typography variant="h5" fontWeight={700} color="#1976d2">
            Welcome to Vedant's AI
          </Typography>
        </Box>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
          Chat with your personal AI assistant!
        </Typography>
        <Box sx={{
          minHeight: 120,
          maxHeight: 220,
          overflowY: 'auto',
          mb: 2,
          background: '#f5f7fa',
          borderRadius: 2,
          p: 2,
          boxShadow: 1,
        }}>
          {messages.map((msg, idx) => (
            <Box
              key={idx}
              sx={{
                display: 'flex',
                flexDirection: msg.role === "user" ? "row-reverse" : "row",
                alignItems: 'flex-start',
                mb: 2
              }}
            >
              <Avatar
                sx={{
                  bgcolor: msg.role === "user" ? "#1976d2" : "#388e3c",
                  width: 32,
                  height: 32,
                  fontSize: 18,
                  mr: msg.role === "user" ? 0 : 1,
                  ml: msg.role === "user" ? 1 : 0
                }}
              >
                {msg.role === "user" ? "U" : <SmartToyIcon sx={{ fontSize: 20 }} />}
              </Avatar>
              <Box
                sx={{
                  bgcolor: msg.role === "user" ? "#e3f2fd" : "#e8f5e9",
                  color: "#222",
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  maxWidth: "75%",
                  boxShadow: 1,
                  fontSize: { xs: '0.98rem', sm: '1.05rem' },
                  ml: msg.role === "user" ? 0 : 1,
                  mr: msg.role === "user" ? 1 : 0
                }}
              >
                <Typography sx={{ fontWeight: 500 }}>
                  {msg.content}
                </Typography>
              </Box>
            </Box>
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