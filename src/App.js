import React, { useEffect, useState } from 'react';
import HealthTracker from './components/HealthTracker';
import ExerciseTracker from './components/ExerciseTracker';
import UpcomingEvents from './components/UpcomingEvents';
import AdminEventsManager from './components/AdminEventsManager';
import LoginPage from './components/LoginPage';
import ChatAICard from './components/ChatAICard';
import { Box, Button, Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar, Grid } from '@mui/material';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import EventIcon from '@mui/icons-material/Event';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SmartToyIcon from '@mui/icons-material/SmartToy';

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
  { key: 'admin', label: 'Manage Events', icon: <AdminPanelSettingsIcon />, adminOnly: true },
  { key: 'chatai', label: "Vedant's AI", icon: <SmartToyIcon /> }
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

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  // Maintain state for each card
  const [healthTrackerState, setHealthTrackerState] = useState({});
  const [exerciseTrackerState, setExerciseTrackerState] = useState({});
  const [upcomingEventsState, setUpcomingEventsState] = useState({});
  const [adminEventsManagerState, setAdminEventsManagerState] = useState({});

  // Responsive sidebar width
  const drawerWidth = 220;

  // Responsive main content area
  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100vw',
        position: 'relative',
        display: 'flex',
        bgcolor: '#f5f7fa',
        flexDirection: { xs: 'column', sm: 'row' }
      }}
    >
      {!isAuthenticated ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <>
          {/* Sidebar Drawer */}
          <Drawer
            variant="permanent"
            sx={{
              width: { xs: '100vw', sm: 70, md: drawerWidth },
              height: { xs: 60, sm: '100vh' },
              flexShrink: 0,
              [`& .MuiDrawer-paper`]: {
                width: { xs: '100vw', sm: 70, md: drawerWidth },
                height: { xs: 60, sm: '100vh' },
                boxSizing: 'border-box',
                background: 'linear-gradient(135deg, #e0f7fa 0%, #fffde4 100%)',
                borderRight: 'none',
                pt: { xs: 0, sm: 2 },
                pb: { xs: 0, sm: 2 },
                display: 'flex',
                flexDirection: { xs: 'row', sm: 'column' },
                alignItems: { xs: 'center', sm: 'stretch' },
                justifyContent: { xs: 'center', sm: 'flex-start' },
                transition: 'width 0.3s, height 0.3s'
              }
            }}
          >
            <Toolbar sx={{ display: { xs: 'none', sm: 'block' } }} />
            <List sx={{ display: 'flex', flexDirection: { xs: 'row', sm: 'column' }, width: '100%', p: 0 }}>
              {CARD_OPTIONS.filter(opt => !opt.adminOnly || currentUser.isAdmin).map(opt => (
                <ListItem
                  button
                  key={opt.key}
                  selected={selectedCard === opt.key}
                  onClick={() => setSelectedCard(opt.key)}
                  sx={{
                    mb: { xs: 0, sm: 1 },
                    borderRadius: 2,
                    bgcolor: selectedCard === opt.key ? '#1976d2' : 'transparent',
                    color: selectedCard === opt.key ? '#fff' : '#1976d2',
                    minHeight: { xs: 60, sm: 48 },
                    px: { xs: 2, sm: 2 },
                    justifyContent: 'center',
                    flex: 1,
                    '&:hover': {
                      bgcolor: '#e3f2fd'
                    }
                  }}
                >
                  <ListItemIcon sx={{ color: selectedCard === opt.key ? '#fff' : '#1976d2', minWidth: 0, mr: 0, justifyContent: 'center' }}>
                    {opt.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={opt.label}
                    primaryTypographyProps={{
                      fontWeight: selectedCard === opt.key ? 700 : 500,
                      fontSize: { xs: '0.75rem', sm: '1.1rem' },
                      display: { xs: 'none', sm: 'block' }
                    }}
                    sx={{ display: { xs: 'none', sm: 'block' } }}
                  />
                </ListItem>
              ))}
            </List>
            <Box sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }} />
            <Box sx={{ p: { xs: 0, sm: 2 }, width: '100%' }}>
              <Button
                variant="outlined"
                color="error"
                onClick={handleLogout}
                fullWidth
                sx={{
                  fontWeight: 600,
                  fontSize: { xs: '0.85rem', sm: '1rem' },
                  display: { xs: 'none', sm: 'block' }
                }}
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
              p: { xs: 1, sm: 3, md: 6 },
              minHeight: '100vh',
              transition: 'padding 0.3s',
              width: '100%',
              boxSizing: 'border-box'
            }}
          >
            <Grid
              container
              spacing={2}
              justifyContent="center"
              alignItems="flex-start"
              sx={{
                width: '100%',
                maxWidth: { xs: '100vw', sm: '900px', md: '1200px' },
                mx: 'auto'
              }}
            >
              <Grid item xs={12} sm={11} md={9} lg={7} sx={{ width: '100%' }}>
                {/* All cards mounted, only selectedCard is visible */}
                <Box sx={{ position: 'relative', width: '100%' }}>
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
                  <Box sx={{ display: selectedCard === 'chatai' ? 'block' : 'none', width: '100%' }}>
                    <ChatAICard />
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Box>
          {/* Floating Logout Button for mobile */}
          {isAuthenticated && (
            <Button
              variant="contained"
              color="error"
              onClick={handleLogout}
              sx={{
                position: 'fixed',
                bottom: 16,
                right: 16,
                zIndex: 1000,
                display: { xs: 'flex', sm: 'none' },
                fontWeight: 700,
                boxShadow: 3,
                borderRadius: 50,
                px: 3,
                py: 1.2,
                fontSize: '1rem'
              }}
            >
              Log Out
            </Button>
          )}
        </>
      )}
      {/* Animated gym background */}
      <Box sx={gymBgStyle}>
        <style>
          {`
            @keyframes dumbbellMove {
              0% { transform: rotate(-10deg) translateY(0);}
              50% { transform: rotate(10deg) translateY(-20px);}
              100% { transform: rotate(-10deg) translateY(0);}
            }
            @keyframes plateSpin {
              0% { transform: rotate(0);}
              100% { transform: rotate(360deg);}
            }
            @keyframes plateFloat {
              0% { transform: translateY(0);}
              50% { transform: translateY(30px);}
              100% { transform: translateY(0);}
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
    </Box>
  );
}

export default App;
