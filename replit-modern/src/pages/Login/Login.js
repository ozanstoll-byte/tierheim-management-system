import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Card,
  CardContent,
  Grid,
  Avatar,
  Chip,
  IconButton,
  InputAdornment,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Login as LoginIcon,
  Pets,
  LocalShipping,
  Phone,
  AdminPanelSettings,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, loading } = useAuth();

  const demoUsers = [
    {
      username: 'pfleger1',
      password: 'password',
      role: 'pfleger',
      name: 'Anna Schmidt',
      avatar: '👩‍⚕️',
      color: '#2e7d32',
      icon: <Pets />,
      description: 'Tierpflege & Vermittlung'
    },
    {
      username: 'fahrer1',
      password: 'password',
      role: 'fahrer',
      name: 'Tom Weber',
      avatar: '👨‍🚒',
      color: '#f57c00',
      icon: <LocalShipping />,
      description: 'Einsätze & Rettung'
    },
    {
      username: 'hotliner1',
      password: 'password',
      role: 'hotliner',
      name: 'Lisa Müller',
      avatar: '👩‍💻',
      color: '#7b1fa2',
      icon: <Phone />,
      description: 'Hotline & Koordination'
    },
    {
      username: 'admin',
      password: 'password',
      role: 'admin',
      name: 'Max Mustermann',
      avatar: '👨‍💼',
      color: '#d32f2f',
      icon: <AdminPanelSettings />,
      description: 'Vollzugriff & Verwaltung'
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await login(username, password);
    } catch (err) {
      setError('Ungültige Anmeldedaten. Bitte versuchen Sie es erneut.');
    }
  };

  const handleDemoLogin = (demoUser) => {
    setUsername(demoUser.username);
    setPassword(demoUser.password);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left Side - Branding */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Box sx={{ color: 'white', textAlign: { xs: 'center', md: 'left' } }}>
                <Typography variant="h2" sx={{ fontWeight: 700, mb: 2 }}>
                  🏥 Tierheim Management 2.0
                </Typography>
                <Typography variant="h5" sx={{ mb: 4, opacity: 0.9, fontWeight: 300 }}>
                  Moderne Lösung für Tierheime und Tierschutzvereine
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                  <Chip 
                    label="🐾 Tierverwaltung" 
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 500 }} 
                  />
                  <Chip 
                    label="🚑 Einsatzmanagement" 
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 500 }} 
                  />
                  <Chip 
                    label="📞 Hotline-System" 
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 500 }} 
                  />
                  <Chip 
                    label="📊 Analytics" 
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 500 }} 
                  />
                </Box>
              </Box>
            </motion.div>
          </Grid>

          {/* Right Side - Login Form */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Paper 
                elevation={24} 
                sx={{ 
                  p: 4, 
                  borderRadius: 4,
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                  <Avatar
                    sx={{
                      width: 64,
                      height: 64,
                      bgcolor: 'primary.main',
                      mx: 'auto',
                      mb: 2,
                      fontSize: '2rem',
                    }}
                  >
                    🔐
                  </Avatar>
                  <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                    Anmelden
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Willkommen zurück! Bitte melden Sie sich an.
                  </Typography>
                </Box>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                      {error}
                    </Alert>
                  </motion.div>
                )}

                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="username"
                    label="Benutzername"
                    name="username"
                    autoComplete="username"
                    autoFocus
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    name="password"
                    label="Passwort"
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 3 }}
                  />
                  
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={loading}
                    startIcon={<LoginIcon />}
                    sx={{ 
                      py: 1.5, 
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      borderRadius: 2,
                      background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #1565c0 30%, #1976d2 90%)',
                      }
                    }}
                  >
                    {loading ? 'Anmelden...' : 'Anmelden'}
                  </Button>
                </Box>

                {/* Demo Users */}
                <Box sx={{ mt: 4 }}>
                  <Typography variant="h6" sx={{ mb: 2, textAlign: 'center', fontWeight: 600 }}>
                    Demo-Zugänge
                  </Typography>
                  <Grid container spacing={2}>
                    {demoUsers.map((user) => (
                      <Grid item xs={12} sm={6} key={user.username}>
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Card
                            sx={{
                              cursor: 'pointer',
                              transition: 'all 0.2s',
                              border: 2,
                              borderColor: 'transparent',
                              '&:hover': {
                                borderColor: user.color,
                                boxShadow: `0 4px 20px ${user.color}30`,
                              },
                            }}
                            onClick={() => handleDemoLogin(user)}
                          >
                            <CardContent sx={{ p: 2, textAlign: 'center' }}>
                              <Avatar
                                sx={{
                                  bgcolor: user.color,
                                  mx: 'auto',
                                  mb: 1,
                                  width: 40,
                                  height: 40,
                                }}
                              >
                                {user.avatar}
                              </Avatar>
                              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                                {user.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                                {user.description}
                              </Typography>
                              <Chip
                                label={user.username}
                                size="small"
                                sx={{ 
                                  bgcolor: `${user.color}15`,
                                  color: user.color,
                                  fontWeight: 500,
                                  fontSize: '0.7rem'
                                }}
                              />
                            </CardContent>
                          </Card>
                        </motion.div>
                      </Grid>
                    ))}
                  </Grid>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 2 }}>
                    Klicken Sie auf eine Karte für automatische Anmeldung
                  </Typography>
                </Box>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Login;