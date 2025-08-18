import React, { useEffect, useState } from 'react';
import HealthTracker from './components/HealthTracker';
import ExerciseTracker from './components/ExerciseTracker';
import UpcomingEvents from './components/UpcomingEvents';
import AdminEventsManager from './components/AdminEventsManager';
import LoginPage from './components/LoginPage';
import { Box, Button, Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import EventIcon from '@mui/icons-material/Event';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

// Animated gym background styles for the whole screen (lighter, more vibrant)
const gymBgStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  zIndex: -1,
  overflow: 'hidden',
  background: 'linear-gradient(120deg, #e0f7fa 0%, #fffde4 100%)',
};

const svgDumbbell = (
  <svg width="100%" height="100%" viewBox="0 0 120 40" fill="none">
    <rect x="10" y="15" width="100" height="10" rx="5" fill="#1976d2" />
    <rect x="0" y="10" width="20" height="20" rx="10" fill="#ffb300" />
    <rect x="100" y="10" width="20" height="20" rx="10" fill="#ffb300" />
  </svg>
);

const dumbbellStyle = (size, top, left, animation) => ({
  position: 'absolute',
  top,
  left,
  width: size,
  height: size,
  opacity: 0.18,
  animation,
  zIndex: -1,
});

const plateStyle = (size, top, left, color, animation) => ({
  position: 'absolute',
  top,
  left,
  width: size,
  height: size,
  borderRadius: '50%',
  background: color,
  opacity: 0.13,
  animation,
  zIndex: -1,
});

// Simulate current user (replace with real auth logic)
const currentUser = { isAdmin: true, email: "admin@example.com" };

const CARD_OPTIONS = [
  { key: 'health', label: 'Health Tracker', icon: <FitnessCenterIcon /> },
  { key: 'exercise', label: 'Exercise Tracker', icon: <DirectionsRunIcon /> },
  { key: 'events', label: 'Upcoming Events', icon: <EventIcon /> },
  { key: 'admin', label: 'Manage Events', icon: <AdminPanelSettingsIcon />, adminOnly: true }
];

function App() {
  const [today, setToday] = useState(new Date().toDateString());
  const [exerciseKey, setExerciseKey] = useState(today);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedCard, setSelectedCard] = useState('health');
  const [events, setEvents] = useState([
    {
      title: "Yoga Class",
      date: "2025-08-20",
      lastRegDate: "2025-08-19",
      description: "Morning yoga session at the gym.",
      registrations: [],
      createdBy: "admin@example.com"
    },
    {
      title: "Nutrition Seminar",
      date: "2025-08-22",
      lastRegDate: "2025-08-21",
      description: "Learn about healthy eating habits.",
      registrations: [],
      createdBy: "admin@example.com"
    }
  ]);

  const [showLoginEffect, setShowLoginEffect] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const currentDate = new Date().toDateString();
      if (currentDate !== today) {
        setToday(currentDate);
        setExerciseKey(currentDate);
      }
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, [today]);

  // Simulate login for demo (replace with real Google OAuth logic)
  const handleLogin = () => {
    setShowLoginEffect(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      setShowLoginEffect(false);
    }, 1800); // Animation duration
  };
  const handleLogout = () => setIsAuthenticated(false);

  // Maintain state for each card
  const [healthTrackerState, setHealthTrackerState] = useState({});
  const [exerciseTrackerState, setExerciseTrackerState] = useState({});
  const [upcomingEventsState, setUpcomingEventsState] = useState({});
  const [adminEventsManagerState, setAdminEventsManagerState] = useState({});

  // Render selected card
  const renderCard = () => {
    switch (selectedCard) {
      case 'health':
        return (
          <HealthTracker
            state={healthTrackerState}
            setState={setHealthTrackerState}
          />
        );
      case 'exercise':
        return (
          <ExerciseTracker
            key={exerciseKey}
            state={exerciseTrackerState}
            setState={setExerciseTrackerState}
          />
        );
      case 'events':
        return (
          <UpcomingEvents
            events={events}
            setEvents={setEvents}
            currentUser={currentUser}
            state={upcomingEventsState}
            setState={setUpcomingEventsState}
          />
        );
      case 'admin':
        return currentUser.isAdmin ? (
          <AdminEventsManager
            events={events}
            setEvents={setEvents}
            currentUser={currentUser}
            state={adminEventsManagerState}
            setState={setAdminEventsManagerState}
          />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', width: '100vw', position: 'relative', display: 'flex' }}>
      {/* Gym Aesthetic Animated Background */}
      <Box sx={gymBgStyle}>
        <style>
          {`
            @keyframes dumbbellMove {
              0% { transform: rotate(-10deg) translateY(0); }
              50% { transform: rotate(10deg) translateY(-20px); }
              100% { transform: rotate(-10deg) translateY(0); }
            }
            @keyframes plateSpin {
              0% { transform: rotate(0); }
              100% { transform: rotate(360deg); }
            }
            @keyframes plateFloat {
              0% { transform: translateY(0); }
              50% { transform: translateY(30px); }
              100% { transform: translateY(0); }
            }
            @keyframes loginFadeIn {
              0% { opacity: 0; transform: scale(0.8);}
              60% { opacity: 1; transform: scale(1.05);}
              100% { opacity: 1; transform: scale(1);}
            }
            @keyframes confetti {
              0% { opacity: 0; transform: translateY(-40px);}
              30% { opacity: 1; }
              100% { opacity: 0; transform: translateY(60px);}
            }
          `}
        </style>
        {/* Dumbbells */}
        <Box sx={dumbbellStyle('120px', '8%', '7%', 'dumbbellMove 7s ease-in-out infinite')}>
          {svgDumbbell}
        </Box>
        <Box sx={dumbbellStyle('80px', '70%', '80%', 'dumbbellMove 9s ease-in-out infinite')}>
          {svgDumbbell}
        </Box>
        {/* Plates */}
        <Box sx={plateStyle('90px', '60%', '20%', '#388e3c', 'plateFloat 10s ease-in-out infinite')} />
        <Box sx={plateStyle('60px', '30%', '70%', '#1976d2', 'plateSpin 8s linear infinite')} />
        <Box sx={plateStyle('120px', '15%', '75%', '#ffb300', 'plateFloat 12s ease-in-out infinite')} />
        <Box sx={plateStyle('50px', '80%', '10%', '#e0e0e0', 'plateSpin 7s linear infinite')} />
      </Box>
      {/* Login effect animation overlay */}
      {showLoginEffect && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 2000,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'rgba(255,255,255,0.85)',
            animation: 'loginFadeIn 1.8s cubic-bezier(.4,0,.2,1)'
          }}
        >
          <Box sx={{ textAlign: 'center' }}>
            <Box sx={{ mb: 2 }}>
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="55" fill="#e0f7fa" />
                <text x="60" y="70" textAnchor="middle" fontSize="38" fontWeight="bold" fill="#1976d2">🎉</text>
              </svg>
            </Box>
            <Typography variant="h4" fontWeight={700} color="#1976d2" sx={{ mb: 1 }}>
              Welcome!
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Preparing your dashboard...
            </Typography>
            {/* Confetti animation */}
            <Box sx={{ position: 'absolute', left: '50%', top: '60%', transform: 'translateX(-50%)', pointerEvents: 'none' }}>
              {[...Array(18)].map((_, i) => (
                <Box
                  key={i}
                  sx={{
                    position: 'absolute',
                    left: `${Math.random() * 400 - 200}px`,
                    top: `${Math.random() * 60 - 30}px`,
                    fontSize: `${Math.random() * 18 + 16}px`,
                    color: ['#1976d2', '#ffb300', '#388e3c', '#d32f2f'][i % 4],
                    opacity: 0,
                    animation: `confetti 1.2s ${0.2 + Math.random()}s ease-in-out forwards`
                  }}
                >
                  {['💪','🏋️','🏃','🥗','🎉','🏆'][i % 6]}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      )}
      {/* Show LoginPage if not authenticated */}
      {!isAuthenticated && !showLoginEffect ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <>
          {/* Sidebar Drawer */}
          <Drawer
            variant="permanent"
            sx={{
              width: 220,
              flexShrink: 0,
              [`& .MuiDrawer-paper`]: {
                width: 220,
                boxSizing: 'border-box',
                background: 'linear-gradient(135deg, #e0f7fa 0%, #fffde4 100%)',
                borderRight: 'none',
                pt: 2
              }
            }}
          >
            <Toolbar />
            <List>
              {CARD_OPTIONS.filter(opt => !opt.adminOnly || currentUser.isAdmin).map(opt => (
                <ListItem
                  button
                  key={opt.key}
                  selected={selectedCard === opt.key}
                  onClick={() => setSelectedCard(opt.key)}
                  sx={{
                    mb: 1,
                    borderRadius: 2,
                    bgcolor: selectedCard === opt.key ? '#1976d2' : 'transparent',
                    color: selectedCard === opt.key ? '#fff' : '#1976d2',
                    '&:hover': {
                      bgcolor: '#e3f2fd'
                    }
                  }}
                >
                  <ListItemIcon sx={{ color: selectedCard === opt.key ? '#fff' : '#1976d2' }}>
                    {opt.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={opt.label}
                    primaryTypographyProps={{
                      fontWeight: selectedCard === opt.key ? 700 : 500,
                      fontSize: '1.1rem'
                    }}
                  />
                </ListItem>
              ))}
            </List>
            <Box sx={{ flexGrow: 1 }} />
            <Box sx={{ p: 2 }}>
              <Button
                variant="outlined"
                color="error"
                onClick={handleLogout}
                fullWidth
                sx={{ fontWeight: 600 }}
              >
                Log Out
              </Button>
            </Box>
          </Drawer>
          {/* Main Content Area */}
          <Box
            sx={{
              flexGrow: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              p: { xs: 2, md: 6 },
              minHeight: '100vh'
            }}
          >
            {/* All cards mounted, only selectedCard is visible */}
            <Box sx={{
              width: { xs: '100%', md: '80%', lg: '60%' },
              maxWidth: '900px',
              mt: 4,
              position: 'relative'
            }}>
              <Box sx={{ display: selectedCard === 'health' ? 'block' : 'none', width: '100%' }}>
                <HealthTracker
                  state={healthTrackerState}
                  setState={setHealthTrackerState}
                />
              </Box>
              <Box sx={{ display: selectedCard === 'exercise' ? 'block' : 'none', width: '100%' }}>
                <ExerciseTracker
                  key={exerciseKey}
                  state={exerciseTrackerState}
                  setState={setExerciseTrackerState}
                />
              </Box>
              <Box sx={{ display: selectedCard === 'events' ? 'block' : 'none', width: '100%' }}>
                <UpcomingEvents
                  events={events}
                  setEvents={setEvents}
                  currentUser={currentUser}
                  state={upcomingEventsState}
                  setState={setUpcomingEventsState}
                />
              </Box>
              {currentUser.isAdmin && (
                <Box sx={{ display: selectedCard === 'admin' ? 'block' : 'none', width: '100%' }}>
                  <AdminEventsManager
                    events={events}
                    setEvents={setEvents}
                    currentUser={currentUser}
                    state={adminEventsManagerState}
                    setState={setAdminEventsManagerState}
                  />
                </Box>
              )}
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
}

export default App;
