import React, { useState, useRef, useMemo } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Divider,
  Fade
} from '@mui/material';

// SVG Dumbbell and Ball (bigger size)
const svgDumbbell = (
  <svg width="90" height="36" viewBox="0 0 90 36" fill="none">
    <rect x="15" y="12" width="60" height="12" rx="6" fill="#1976d2" />
    <rect x="0" y="6" width="15" height="24" rx="7.5" fill="#388e3c" />
    <rect x="75" y="6" width="15" height="24" rx="7.5" fill="#ffb300" />
  </svg>
);

const svgBall = (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="24" fill="#e0f7fa" />
    <circle cx="24" cy="24" r="16" fill="#1976d2" opacity="0.3" />
  </svg>
);

const API_BASE = 'https://healthtrackersolution.onrender.com';

const LoginPage = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const errorTimeoutRef = useRef();

  const LOGIN_API = `${API_BASE}/api/User/Login`;
  const SIGNUP_API = `${API_BASE}/api/User/SignUp`;

  // Generate 40 random positions and types for dumbbells and balls (memoized so it doesn't change on re-render)
  const bgItems = useMemo(() => (
    Array.from({ length: 40 }).map((_, i) => {
      const type = Math.random() > 0.4 ? 'dumbbell' : 'ball';
      const top = Math.random() * 90; // vh
      const left = Math.random() * 100; // vw
      const duration = 7 + Math.random() * 6; // 7-13s
      const delay = Math.random() * 3; // 0-3s
      const zIndex = 0;
      return {
        key: `bgitem-${i}`,
        type,
        style: {
          position: 'absolute',
          top: `${top}vh`,
          left: `${left}vw`,
          zIndex,
          opacity: 0.18 + Math.random() * 0.22,
          animation: type === 'dumbbell'
            ? `dumbbellMove ${duration}s ease-in-out ${delay}s infinite`
            : Math.random() > 0.5
              ? `ballFloat ${duration}s ease-in-out ${delay}s infinite`
              : `ballSpin ${duration}s linear ${delay}s infinite`
        }
      };
    })
  ), []); // Only generate once

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (isSignUp) {
      if (!name || !phone || !password) {
        setError('Please fill all fields.');
        setName('');
        setPhone('');
        setPassword('');
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(SIGNUP_API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            phoneNumber: Number(phone),
            password,
            isSuperUser: false
          })
        });
        let data;
        let message = '';
        try {
          message = await res.text();
          data = JSON.parse(message);
        } catch {
          data = null;
        }
        if (res.ok && typeof message === 'string' && message.toLowerCase().includes('user creeated successfully')) {
          setError('You have signed in successfully');
          setIsSignUp(false);
          setName('');
          setPhone('');
          setPassword('');
        } else if (typeof message === 'string' && message.toLowerCase().includes('already exists')) {
          setError('User with this phone number already exists.');
          setName('');
          setPhone('');
          setPassword('');
        } else if (typeof message === 'string' && message.toLowerCase().includes('user data is required')) {
          setError('User data is required.');
          setName('');
          setPhone('');
          setPassword('');
        } else if (data && data.error) {
          setError(data.error);
          setName('');
          setPhone('');
          setPassword('');
        } else {
          setError('Sign up failed.');
          setName('');
          setPhone('');
          setPassword('');
        }
      } catch (err) {
        setError('Network error. Please try again.');
        setName('');
        setPhone('');
        setPassword('');
      }
      setLoading(false);
    } else {
      if (!phone || !password) {
        setError('Please fill all fields.');
        setPhone('');
        setPassword('');
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`${API_BASE}/api/User/Login/${phone}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(password)
        });
        const message = await res.text();
        if (res.ok) {
          // Successful login, go to dashboard
          onLogin({ phone });
        } else {
          // Show error message from backend
          setError('Invalid phone or password.');
          setPhone('');
          setPassword('');
        }
      } catch (err) {
        setError('Network error. Please try again.');
        setPhone('');
        setPassword('');
      }
      setLoading(false);
    }
  };

  // Clear error on page switch
  React.useEffect(() => {
    setError('');
    if (errorTimeoutRef.current) {
      clearTimeout(errorTimeoutRef.current);
    }
  }, [isSignUp]);

  // Auto-hide error after 3 seconds
  React.useEffect(() => {
    if (error) {
      if (errorTimeoutRef.current) {
        clearTimeout(errorTimeoutRef.current);
      }
      errorTimeoutRef.current = setTimeout(() => {
        setError('');
      }, 3000);
    }
    return () => {
      if (errorTimeoutRef.current) {
        clearTimeout(errorTimeoutRef.current);
      }
    };
  }, [error]);

  return (
    <Fade in timeout={900}>
      <Box
        sx={{
          minHeight: '100vh',
          width: '100vw',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          background: 'radial-gradient(circle at 50% 30%, #23272f 0%, #181a20 100%)',
        }}
      >
        {/* Animated SVG Dumbbells and Balls */}
        <style>
          {`
            @keyframes dumbbellMove {
              0% { transform: rotate(-10deg) translateY(0);}
              50% { transform: rotate(10deg) translateY(-30px);}
              100% { transform: rotate(-10deg) translateY(0);}
            }
            @keyframes ballFloat {
              0% { transform: translateY(0);}
              50% { transform: translateY(40px);}
              100% { transform: translateY(0);}
            }
            @keyframes ballSpin {
              0% { transform: rotate(0);}
              100% { transform: rotate(360deg);}
            }
          `}
        </style>
        {bgItems.map(item => (
          <Box key={item.key} sx={item.style}>
            {item.type === 'dumbbell' ? svgDumbbell : svgBall}
          </Box>
        ))}
        <Paper
          elevation={12}
          sx={{
            p: { xs: 2, sm: 3, md: 5 },
            borderRadius: 4,
            minWidth: { xs: '90vw', sm: 340 },
            maxWidth: { xs: '95vw', sm: 380 },
            width: { xs: '100%', sm: 'auto' },
            background: 'rgba(30, 32, 38, 0.92)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.20)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 1,
          }}
        >
          <Typography
            variant="h5"
            fontWeight={700}
            color="#fff"
            sx={{ mb: 2, letterSpacing: 1, fontSize: { xs: '1.3rem', sm: '1.7rem' } }}
          >
            {isSignUp ? 'Sign Up' : 'Sign In'}
          </Typography>
          <Divider sx={{ width: '100%', mb: 3, bgcolor: '#444' }} />
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            {isSignUp && (
              <TextField
                label="Name"
                value={name}
                onChange={e => setName(e.target.value)}
                fullWidth
                variant="filled"
                sx={{
                  input: { color: '#fff', background: '#23272f' },
                  label: { color: '#bbb' },
                  fontSize: { xs: '1rem', sm: '1.1rem' }
                }}
              />
            )}
            <TextField
              label="Phone Number"
              type="tel"
              value={phone}
              onChange={e => {
                // Only allow digits
                const val = e.target.value.replace(/\D/g, '');
                setPhone(val);
              }}
              fullWidth
              variant="filled"
              sx={{
                input: { color: '#fff', background: '#23272f' },
                label: { color: '#bbb' },
                fontSize: { xs: '1rem', sm: '1.1rem' }
              }}
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              fullWidth
              variant="filled"
              sx={{
                input: { color: '#fff', background: '#23272f' },
                label: { color: '#bbb' },
                fontSize: { xs: '1rem', sm: '1.1rem' }
              }}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{
                mt: 2,
                py: { xs: 1, sm: 1.5 },
                borderRadius: 3,
                background: 'linear-gradient(45deg, #1976d2 0%, #388e3c 100%)',
                color: '#fff',
                fontWeight: 600,
                letterSpacing: 0.5,
                fontSize: { xs: '1rem', sm: '1.1rem' },
                transition: 'background 0.3s',
                '&:hover': {
                  background: 'linear-gradient(45deg, #155a8a 0%, #2e7031 100%)',
                }
              }}
              disabled={loading}
              fullWidth
            >
              {loading ? 'Loading...' : isSignUp ? 'Sign Up' : 'Sign In'}
            </Button>
            <Button
              onClick={() => setIsSignUp(!isSignUp)}
              sx={{
                mt: 1,
                color: '#bbb',
                textTransform: 'none',
                fontSize: { xs: '0.95rem', sm: '1rem' },
                '&:hover': {
                  color: '#fff',
                }
              }}
              fullWidth
            >
              {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </Button>
            {error && (
              <Typography
                variant="body2"
                color="error"
                sx={{ mt: 2, textAlign: 'center', fontSize: { xs: '0.95rem', sm: '1rem' } }}
              >
                {error}
              </Typography>
            )}
          </Box>
        </Paper>
      </Box>
    </Fade>
  );
};

export default LoginPage;