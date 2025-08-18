import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Tooltip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';

const AdminEventsManager = ({ events, setEvents, currentUser }) => {
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newLastRegDate, setNewLastRegDate] = useState('');
  const [error, setError] = useState('');
  const [showRegistrationsDialog, setShowRegistrationsDialog] = useState(false);
  const [registrationsEventIdx, setRegistrationsEventIdx] = useState(null);

  if (!currentUser?.isAdmin) return null;

  const handleAddEvent = (e) => {
    e.preventDefault();
    setError('');
    if (!newTitle || !newDate || !newLastRegDate) {
      setError('Title, event date, and last registration date are required.');
      return;
    }
    if (newLastRegDate > newDate) {
      setError('Last registration date cannot be after event date.');
      return;
    }
    setEvents([
      ...events,
      {
        title: newTitle,
        date: newDate,
        lastRegDate: newLastRegDate,
        description: newDesc,
        registrations: [],
        createdBy: currentUser.email
      }
    ]);
    setNewTitle('');
    setNewDate('');
    setNewDesc('');
    setNewLastRegDate('');
  };

  const handleDeleteEvent = (idx) => {
    setEvents(events.filter((_, i) => i !== idx));
  };

  const handleShowRegistrations = (idx) => {
    setRegistrationsEventIdx(idx);
    setShowRegistrationsDialog(true);
  };

  const myEvents = events.filter(ev => ev.createdBy === currentUser.email);

  return (
    <Box sx={{
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      py: 4
    }}>
      <Paper elevation={8} sx={{
        p: 4,
        borderRadius: 6,
        maxWidth: 420,
        width: '100%',
        background: 'linear-gradient(135deg, #e0f7fa 0%, #fffde4 100%)',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.10)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <EventAvailableIcon sx={{ fontSize: 36, color: "#1976d2", mr: 1 }} />
          <Typography variant="h5" fontWeight={700} color="#1976d2">
            Manage Events
          </Typography>
        </Box>
        <Divider sx={{ mb: 2, width: '100%' }} />
        <Box component="form" onSubmit={handleAddEvent} sx={{ mb: 2, width: '100%' }}>
          <TextField
            label="Event Title"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            fullWidth
            margin="normal"
            sx={{ background: '#fff', borderRadius: 2 }}
          />
          <TextField
            label="Event Date"
            type="date"
            value={newDate}
            onChange={e => setNewDate(e.target.value)}
            fullWidth
            margin="normal"
            sx={{ background: '#fff', borderRadius: 2 }}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="Last Registration Date"
            type="date"
            value={newLastRegDate}
            onChange={e => setNewLastRegDate(e.target.value)}
            fullWidth
            margin="normal"
            sx={{ background: '#fff', borderRadius: 2 }}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="Description"
            value={newDesc}
            onChange={e => setNewDesc(e.target.value)}
            fullWidth
            margin="normal"
            sx={{ background: '#fff', borderRadius: 2 }}
            multiline
            rows={2}
          />
          {error && (
            <Typography color="error" sx={{ mt: 1 }}>
              {error}
            </Typography>
          )}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{
              mt: 2,
              fontWeight: 600,
              borderRadius: 2,
              boxShadow: '0 2px 8px 0 rgba(31, 38, 135, 0.10)'
            }}
            fullWidth
          >
            Add Event
          </Button>
        </Box>
        <Divider sx={{ mb: 2, width: '100%' }} />
        <Typography variant="subtitle1" color="#388e3c" fontWeight={600} gutterBottom>
          Your Events
        </Typography>
        <List sx={{ width: '100%' }}>
          {myEvents.length === 0 && (
            <ListItem>
              <ListItemText primary="No events added yet." />
            </ListItem>
          )}
          {myEvents.map((ev, idx) => (
            <Paper
              key={idx}
              elevation={3}
              sx={{
                mb: 2,
                borderRadius: 3,
                background: 'linear-gradient(90deg, #e0f7fa 60%, #fffde4 100%)',
                boxShadow: '0 2px 8px 0 rgba(31, 38, 135, 0.08)'
              }}
            >
              <ListItem
                sx={{
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  position: 'relative',
                  p: 2
                }}
              >
                {/* First line: Event name, date, delete */}
                <Box sx={{
                  display: 'flex',
                  alignItems: 'center',
                  width: '100%',
                  justifyContent: 'space-between',
                  mb: 1
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography
                      variant="h6"
                      fontWeight={900}
                      color="black"
                      sx={{ fontSize: '1.35rem', letterSpacing: 0.5 }}
                    >
                      {ev.title}
                    </Typography>
                    <Chip label={ev.date} color="primary" size="small" sx={{ fontWeight: 600 }} />
                  </Box>
                  <Tooltip title="Delete Event">
                    <IconButton edge="end" aria-label="delete" onClick={() => handleDeleteEvent(events.indexOf(ev))}>
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
                {/* Second line: Last Registration Date */}
                <Typography variant="body2" color="#1976d2" sx={{ mb: 1 }}>
                  Last Registration Date: <b>{ev.lastRegDate}</b>
                </Typography>
                {/* Third line: Description */}
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {ev.description}
                </Typography>
                {/* Fourth line: View Registered Users */}
                <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', mt: 1 }}>
                  <Button
                    variant="outlined"
                    color="secondary"
                    sx={{ fontWeight: 600, borderRadius: 2 }}
                    onClick={() => handleShowRegistrations(events.indexOf(ev))}
                    disabled={ev.registrations.length === 0}
                  >
                    View Registered Users
                  </Button>
                  {ev.registrations.length > 0 && (
                    <Typography variant="caption" color="#388e3c" sx={{ ml: 2 }}>
                      {ev.registrations.length} user(s) registered
                    </Typography>
                  )}
                </Box>
              </ListItem>
            </Paper>
          ))}
        </List>
        {/* Registered Users Dialog */}
        <Dialog open={showRegistrationsDialog} onClose={() => setShowRegistrationsDialog(false)}>
          <DialogTitle>Registered Users</DialogTitle>
          <DialogContent>
            {registrationsEventIdx !== null && events[registrationsEventIdx].registrations.length > 0 ? (
              <List>
                {events[registrationsEventIdx].registrations.map((reg, rIdx) => (
                  <ListItem key={rIdx} sx={{ alignItems: 'center' }}>
                    <Avatar src={reg.image} alt={reg.name} sx={{ width: 32, height: 32, mr: 2 }} />
                    <ListItemText
                      primary={
                        <Typography fontWeight={600}>{reg.name}</Typography>
                      }
                      secondary={
                        <Typography variant="body2" color="text.secondary">
                          {reg.email}
                          {reg.phone && <> | {reg.phone}</>}
                        </Typography>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography>No registrations yet.</Typography>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setShowRegistrationsDialog(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </Box>
  );
};

export default AdminEventsManager;