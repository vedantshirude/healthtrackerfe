import React, { useState } from 'react';
import { Container, Typography, TextField, Button, Paper, Box, Avatar, Divider } from '@mui/material';
import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts';

// Example image from Unsplash, you can replace with your own asset
const bannerImage = "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=800&q=80";

const COLORS = ['#1976d2', '#e0e0e0'];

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

const HealthTracker = () => {
  const [caloriesTarget, setCaloriesTarget] = useState('');
  const [proteinTarget, setProteinTarget] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [caloriesConsumed, setCaloriesConsumed] = useState(0);
  const [proteinConsumed, setProteinConsumed] = useState(0);

  const [inputCalories, setInputCalories] = useState('');
  const [inputProtein, setInputProtein] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleAddIntake = (e) => {
    e.preventDefault();
    setCaloriesConsumed(prev => prev + Number(inputCalories));
    setProteinConsumed(prev => prev + Number(inputProtein));
    setInputCalories('');
    setInputProtein('');
  };

  const caloriesRemaining = Math.max(Number(caloriesTarget) - caloriesConsumed, 0);
  const proteinRemaining = Math.max(Number(proteinTarget) - proteinConsumed, 0);

  const caloriesData = [
    { name: 'Consumed', value: caloriesConsumed },
    { name: 'Remaining', value: caloriesRemaining }
  ];
  const proteinData = [
    { name: 'Consumed', value: proteinConsumed },
    { name: 'Remaining', value: proteinRemaining }
  ];

  // Check if both goals are completed
  const isGoalCompleted =
    caloriesConsumed >= Number(caloriesTarget) &&
    proteinConsumed >= Number(proteinTarget);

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
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
            <Avatar
              src={bannerImage}
              alt="Health Banner"
              sx={{ width: 120, height: 120, mb: 2, boxShadow: 3 }}
              variant="rounded"
            />
            <Typography variant="h3" align="center" fontWeight={700} color="#1976d2" gutterBottom>
              Welcome to Health Tracker
            </Typography>
            <Typography variant="h6" align="center" color="text.secondary" gutterBottom>
              Your daily companion for a healthier lifestyle!
            </Typography>
          </Box>
          {!submitted ? (
            <>
              <Typography variant="subtitle1" align="center" gutterBottom>
                Set your calorie and protein goals for today to get started.
              </Typography>
              <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                <TextField
                  label="Calories Goal"
                  type="number"
                  fullWidth
                  required
                  value={caloriesTarget}
                  onChange={(e) => setCaloriesTarget(e.target.value)}
                  margin="normal"
                  inputProps={{ min: 0 }}
                  sx={{ background: '#fff', borderRadius: 2 }}
                />
                <TextField
                  label="Protein Goal (grams)"
                  type="number"
                  fullWidth
                  required
                  value={proteinTarget}
                  onChange={(e) => setProteinTarget(e.target.value)}
                  margin="normal"
                  inputProps={{ min: 0 }}
                  sx={{ background: '#fff', borderRadius: 2 }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="success"
                  fullWidth
                  sx={{ mt: 3, py: 1.5, fontSize: '1.1rem', fontWeight: 600, letterSpacing: 1 }}
                >
                  Save Goals
                </Button>
              </Box>
            </>
          ) : (
            <>
              <Typography variant="h6" align="center" color="success.main" sx={{ mt: 1, mb: 2 }}>
                🎉 Goals saved for today! Stay healthy!
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ width: '48%' }}>
                  <Typography variant="subtitle2" align="center" color="#1976d2" fontWeight={600}>
                    Calories
                  </Typography>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={caloriesData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        startAngle={90}
                        endAngle={450}
                        paddingAngle={2}
                      >
                        {caloriesData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index]} />
                        ))}
                      </Pie>
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                  <Typography align="center" sx={{ mt: 1 }}>
                    {caloriesConsumed} / {caloriesTarget} kcal
                  </Typography>
                </Box>
                <Box sx={{ width: '48%' }}>
                  <Typography variant="subtitle2" align="center" color="#388e3c" fontWeight={600}>
                    Protein
                  </Typography>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={proteinData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        startAngle={90}
                        endAngle={450}
                        paddingAngle={2}
                      >
                        {proteinData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index]} />
                        ))}
                      </Pie>
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                  <Typography align="center" sx={{ mt: 1 }}>
                    {proteinConsumed} / {proteinTarget} g
                  </Typography>
                </Box>
              </Box>
              {!isGoalCompleted ? (
                <>
                  <Box component="form" onSubmit={handleAddIntake} sx={{ mt: 2 }}>
                    <Typography variant="subtitle1" align="center" gutterBottom>
                      Add your intake
                    </Typography>
                    <TextField
                      label="Calories Consumed"
                      type="number"
                      fullWidth
                      required={!inputProtein}
                      value={inputCalories}
                      onChange={(e) => setInputCalories(e.target.value)}
                      margin="normal"
                      inputProps={{ min: 0 }}
                      sx={{ background: '#fff', borderRadius: 2 }}
                    />
                    <TextField
                      label="Protein Consumed (grams)"
                      type="number"
                      fullWidth
                      required={!inputCalories}
                      value={inputProtein}
                      onChange={(e) => setInputProtein(e.target.value)}
                      margin="normal"
                      inputProps={{ min: 0 }}
                      sx={{ background: '#fff', borderRadius: 2 }}
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      fullWidth
                      sx={{ mt: 2, py: 1.2, fontSize: '1rem', fontWeight: 600 }}
                      disabled={!inputCalories && !inputProtein}
                    >
                      Add Intake
                    </Button>
                  </Box>
                  <Typography align="center" sx={{ mt: 3, fontWeight: 500 }}>
                    Remaining Calories: <span style={{ color: "#1976d2", fontWeight: 700 }}>{caloriesRemaining}</span> kcal
                    <br />
                    Remaining Protein: <span style={{ color: "#388e3c", fontWeight: 700 }}>{proteinRemaining}</span> g
                  </Typography>
                </>
              ) : (
                <Typography align="center" sx={{ mt: 4, fontWeight: 700, fontSize: '1.3rem', color: 'success.main' }}>
                  🏆 Congratulations! You completed your intake for today!
                </Typography>
              )}
            </>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default HealthTracker;