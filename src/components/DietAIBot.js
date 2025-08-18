import React, { useEffect } from 'react';
import { Paper, Box, Typography } from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';

const TIDIO_PUBLIC_KEY = "YOUR_TIDIO_PUBLIC_KEY"; // Replace with your Tidio public key

const DietAIBot = () => {
  useEffect(() => {
    // Only add script if not already present
    if (!document.getElementById('tidio-script')) {
      const script = document.createElement('script');
      script.src = `https://code.tidio.co/${TIDIO_PUBLIC_KEY}.js`;
      script.async = true;
      script.id = 'tidio-script';
      document.body.appendChild(script);
    }
    // Show widget when this card is active
    window.tidioChatApi && window.tidioChatApi.show();
    return () => {
      // Hide widget when leaving this card
      window.tidioChatApi && window.tidioChatApi.hide();
    };
  }, []);

  return (
    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
      <Paper elevation={6} sx={{ p: 4, borderRadius: 4, width: '100%', maxWidth: 500, background: 'linear-gradient(135deg, #fffde4 0%, #e0f7fa 100%)', textAlign: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
          <SmartToyIcon sx={{ fontSize: 40, color: "#1976d2", mr: 1 }} />
          <Typography variant="h5" fontWeight={700} color="#1976d2">
            Diet AI Bot
          </Typography>
        </Box>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
          Chat with our AI bot for diet suggestions and nutrition tips!
        </Typography>
        <Typography variant="body2" color="text.secondary">
          The chat widget will appear in the bottom right corner.
        </Typography>
      </Paper>
    </Box>
  );
};

export default DietAIBot;