import React, { useState } from 'react';
import { Container, Typography, Paper, Box, List, ListItem, ListItemText, Button, Dialog, DialogTitle, DialogContent, DialogActions, Avatar, TextField, Grid } from '@mui/material';

const UpcomingEvents = ({ events, setEvents, currentUser }) => {
  const [registerDialogOpen, setRegisterDialogOpen] = useState(false);
  const [selectedEventIdx, setSelectedEventIdx] = useState(null);
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regImage, setRegImage] = useState(null);
  const [regImagePreview, setRegImagePreview] = useState(null);

  // User: Register for event
  const handleRegisterClick = (idx) => {
    setSelectedEventIdx(idx);
    setRegisterDialogOpen(true);
  };

  const handleRegisterSubmit = () => {
    if (regName && regEmail) {
      const updatedEvents = [...events];
      updatedEvents[selectedEventIdx].registrations.push({
        name: regName,
        email: regEmail,
        phone: regPhone,
        image: regImagePreview
      });
      setEvents(updatedEvents);
      setRegisterDialogOpen(false);
      setRegName('');
      setRegEmail('');
      setRegPhone('');
      setRegImage(null);
      setRegImagePreview(null);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setRegImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setRegImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setRegImagePreview(null);
    }
  };

  // Helper to check if registration is allowed
  const isRegistrationOpen = (lastRegDate) => {
    if (!lastRegDate) return true;
    const today = new Date();
    const lastDate = new Date(lastRegDate);
    // Registration allowed if today <= lastRegDate
    return today.setHours(0,0,0,0) <= lastDate.setHours(23,59,59,999);
  };

  return (
    <Box sx={{ width: '100%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100%' }}>
      <Container maxWidth="sm" sx={{ py: 6, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Paper elevation={6} sx={{ p: 4, borderRadius: 4, background: 'linear-gradient(135deg, #e0f7fa 0%, #fffde4 100%)', width: '100%' }}>
          <Typography variant="h4" align="center" fontWeight={700} color="#1976d2" gutterBottom>
            Upcoming Events
          </Typography>
          <Typography variant="subtitle1" align="center" color="text.secondary" gutterBottom>
            Stay updated and register for health and fitness events!
          </Typography>
          <Grid container spacing={2}>
            {events.length === 0 && (
              <Grid item xs={12}>
                <Typography variant="body1" align="center" color="text.secondary">
                  No upcoming events.
                </Typography>
              </Grid>
            )}
            {events.map((event, idx) => {
              const registrationOpen = isRegistrationOpen(event.lastRegDate);
              return (
                <Grid item xs={12} key={idx}>
                  <Box sx={{
                    p: { xs: 1, sm: 2 },
                    borderRadius: 2,
                    background: '#fff',
                    boxShadow: 1,
                    mb: 2
                  }}>
                    <Typography variant="subtitle1" fontWeight={600} color="#1976d2">
                      {event.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {event.description}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Date: {event.date}
                    </Typography>
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        mt: 1,
                        fontSize: { xs: '0.9rem', sm: '1rem' }
                      }}
                      onClick={() => handleRegisterClick(idx)}
                      disabled={!registrationOpen}
                    >
                      {registrationOpen ? 'Register' : 'Registration Closed'}
                    </Button>
                    {event.registrations.length > 0 && (
                      <Typography variant="caption" sx={{ mt: 1 }}>
                        Registered: {event.registrations.length}
                      </Typography>
                    )}
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Paper>
        {/* Registration Dialog */}
        <Dialog open={registerDialogOpen} onClose={() => setRegisterDialogOpen(false)}>
          <DialogTitle>Register for Event</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Name"
              value={regName}
              onChange={(e) => setRegName(e.target.value)}
              required
            />
            <TextField
              label="Email"
              type="email"
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
              required
            />
            <TextField
              label="Phone"
              type="tel"
              value={regPhone}
              onChange={(e) => setRegPhone(e.target.value)}
            />
            <Button
              variant="outlined"
              component="label"
              sx={{ mt: 1 }}
            >
              Upload Image
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />
            </Button>
            {regImagePreview && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
                <Avatar src={regImagePreview} alt="Preview" sx={{ width: 64, height: 64 }} />
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setRegisterDialogOpen(false)}>Cancel</Button>
            <Button
              onClick={handleRegisterSubmit}
              variant="contained"
              color="primary"
              disabled={!regName || !regEmail}
            >
              Register
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default UpcomingEvents;