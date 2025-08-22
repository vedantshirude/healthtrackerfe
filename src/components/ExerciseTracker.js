import React, { useState } from 'react';
import { Container, Typography, TextField, Button, Paper, Box, MenuItem, List, ListItem, ListItemText, Divider, Grid } from '@mui/material';

const defaultExercises = [
  'Bench Press',
  'Squats',
  'Deadlift',
  'Pull Ups',
  'Shoulder Press',
  'Bicep Curl',
  'Tricep Extension'
];

const lightBgStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  zIndex: -1,
  overflow: 'hidden',
  background: 'linear-gradient(120deg, #e0f7fa 0%, #fffde4 100%)',
};

const circleStyle = (size, top, left, color, animation) => ({
  position: 'absolute',
  width: size,
  height: size,
  borderRadius: '50%',
  background: color,
  top,
  left,
  opacity: 0.3,
  animation,
});

const ExerciseTracker = () => {
  const [exerciseType, setExerciseType] = useState('');
  const [customExercise, setCustomExercise] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [exerciseList, setExerciseList] = useState([]);
  const [allExercises, setAllExercises] = useState(defaultExercises);

  const handleAddExerciseType = () => {
    if (customExercise && !allExercises.includes(customExercise)) {
      setAllExercises([...allExercises, customExercise]);
      setExerciseType(customExercise);
      setCustomExercise('');
    }
  };

  const handleAddExercise = (e) => {
    e.preventDefault();
    if (exerciseType && sets && reps) {
      setExerciseList([
        ...exerciseList,
        { type: exerciseType, sets, reps }
      ]);
      setExerciseType('');
      setSets('');
      setReps('');
    }
  };

  return (
    <Box sx={{ width: '100%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100%' }}>
      {/* Animated Background */}
      <Box sx={lightBgStyle}>
        <style>
          {`
            @keyframes float1 {
              0% { transform: translateY(0); }
              50% { transform: translateY(-30px); }
              100% { transform: translateY(0); }
            }
            @keyframes float2 {
              0% { transform: translateY(0); }
              50% { transform: translateY(40px); }
              100% { transform: translateY(0); }
            }
            @keyframes float3 {
              0% { transform: translateY(0); }
              50% { transform: translateY(-20px); }
              100% { transform: translateY(0); }
            }
          `}
        </style>
        <Box sx={circleStyle('300px', '10%', '5%', '#1976d2', 'float1 8s ease-in-out infinite')} />
        <Box sx={circleStyle('200px', '70%', '80%', '#388e3c', 'float2 10s ease-in-out infinite')} />
        <Box sx={circleStyle('150px', '60%', '20%', '#ffb300', 'float3 12s ease-in-out infinite')} />
        <Box sx={circleStyle('100px', '30%', '70%', '#e0e0e0', 'float1 9s ease-in-out infinite')} />
      </Box>
      <Container maxWidth="sm" sx={{ py: 6, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Paper elevation={6} sx={{ p: 4, borderRadius: 4, background: 'linear-gradient(135deg, #e0f7fa 0%, #fffde4 100%)', width: '100%' }}>
          <Typography variant="h4" align="center" fontWeight={700} color="#1976d2" gutterBottom>
            Today's Gym Exercises
          </Typography>
          <Typography variant="subtitle1" align="center" color="text.secondary" gutterBottom>
            Plan and log your workout for today!
          </Typography>
          <Box component="form" onSubmit={handleAddExercise} sx={{ mt: 2 }}>
            <TextField
              select
              label="Exercise Type"
              value={exerciseType}
              onChange={(e) => setExerciseType(e.target.value)}
              fullWidth
              required
              margin="normal"
              sx={{ background: '#fff', borderRadius: 2 }}
            >
              {allExercises.map((ex, idx) => (
                <MenuItem key={idx} value={ex}>{ex}</MenuItem>
              ))}
            </TextField>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="Sets"
                type="number"
                value={sets}
                onChange={(e) => setSets(e.target.value)}
                required
                inputProps={{ min: 1 }}
                sx={{ background: '#fff', borderRadius: 2, flex: 1 }}
              />
              <TextField
                label="Reps"
                type="number"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                required
                inputProps={{ min: 1 }}
                sx={{ background: '#fff', borderRadius: 2, flex: 1 }}
              />
            </Box>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3, py: 1.2, fontSize: '1rem', fontWeight: 600 }}
            >
              Add Exercise
            </Button>
          </Box>
          <Divider sx={{ my: 3 }} />
          <Typography variant="subtitle2" align="center" color="#1976d2" fontWeight={600} gutterBottom>
            Add New Exercise Type
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <TextField
              label="New Exercise"
              value={customExercise}
              onChange={(e) => setCustomExercise(e.target.value)}
              sx={{ background: '#fff', borderRadius: 2, flex: 1 }}
            />
            <Button
              variant="outlined"
              color="success"
              onClick={handleAddExerciseType}
              sx={{ fontWeight: 600 }}
              disabled={!customExercise}
            >
              Add Type
            </Button>
          </Box>
          <Divider sx={{ my: 3 }} />
          <Typography variant="h6" align="center" color="#388e3c" gutterBottom>
            Today's Exercise Log
          </Typography>
          <List>
            {exerciseList.length === 0 && (
              <ListItem>
                <ListItemText primary="No exercises added yet." />
              </ListItem>
            )}
            {exerciseList.map((ex, idx) => (
              <ListItem key={idx}>
                <ListItemText
                  primary={`${ex.type}`}
                  secondary={`Sets: ${ex.sets}, Reps: ${ex.reps}`}
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      </Container>
    </Box>
  );
};

export default ExerciseTracker;