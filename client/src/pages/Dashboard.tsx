import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import {
  Pets,
  LocalShipping,
  Phone,
  Warning,
} from '@mui/icons-material';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

interface DashboardStats {
  totalAnimals: number;
  activeMissions: number;
  openCalls: number;
  emergencies: number;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalAnimals: 0,
    activeMissions: 0,
    openCalls: 0,
    emergencies: 0,
  });
  const { user } = useAuth();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Simulierte Statistiken - in einer echten App würden diese vom Backend kommen
        const [animalsRes, missionsRes, callsRes] = await Promise.all([
          axios.get('/api/animals'),
          axios.get('/api/missions?status=offen,unterwegs,vor_ort'),
          axios.get('/api/calls?status=offen,bearbeitung'),
        ]);

        const emergencyMissions = await axios.get('/api/missions?priority=notfall&status=offen,unterwegs');
        const emergencyCalls = await axios.get('/api/calls?priority=notfall&status=offen,bearbeitung');

        setStats({
          totalAnimals: animalsRes.data.length,
          activeMissions: missionsRes.data.length,
          openCalls: callsRes.data.length,
          emergencies: emergencyMissions.data.length + emergencyCalls.data.length,
        });
      } catch (error) {
        console.error('Fehler beim Laden der Statistiken:', error);
      }
    };

    fetchStats();
  }, []);

  const StatCard: React.FC<{
    title: string;
    value: number;
    icon: React.ReactNode;
    color: string;
    emergency?: boolean;
  }> = ({ title, value, icon, color, emergency }) => (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="h6">
              {title}
            </Typography>
            <Typography variant="h4" component="h2">
              {value}
              {emergency && value > 0 && (
                <Chip
                  label="NOTFALL"
                  color="error"
                  size="small"
                  sx={{ ml: 1 }}
                />
              )}
            </Typography>
          </Box>
          <Box sx={{ color, fontSize: 40 }}>
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  const getRoleSpecificCards = () => {
    const cards = [];

    if (user?.role === 'pfleger' || user?.role === 'admin') {
      cards.push(
        <Grid item xs={12} sm={6} md={3} key="animals">
          <StatCard
            title="Tiere im Heim"
            value={stats.totalAnimals}
            icon={<Pets />}
            color="#2e7d32"
          />
        </Grid>
      );
    }

    if (user?.role === 'fahrer' || user?.role === 'hotliner' || user?.role === 'admin') {
      cards.push(
        <Grid item xs={12} sm={6} md={3} key="missions">
          <StatCard
            title="Aktive Einsätze"
            value={stats.activeMissions}
            icon={<LocalShipping />}
            color="#1976d2"
          />
        </Grid>
      );
    }

    if (user?.role === 'hotliner' || user?.role === 'admin') {
      cards.push(
        <Grid item xs={12} sm={6} md={3} key="calls">
          <StatCard
            title="Offene Anrufe"
            value={stats.openCalls}
            icon={<Phone />}
            color="#ed6c02"
          />
        </Grid>
      );
    }

    cards.push(
      <Grid item xs={12} sm={6} md={3} key="emergencies">
        <StatCard
          title="Notfälle"
          value={stats.emergencies}
          icon={<Warning />}
          color="#d32f2f"
          emergency
        />
      </Grid>
    );

    return cards;
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="subtitle1" color="textSecondary" gutterBottom>
        Willkommen zurück, {user?.username}!
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {getRoleSpecificCards()}
      </Grid>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          Schnellzugriff
        </Typography>
        <Grid container spacing={2}>
          {user?.role === 'pfleger' && (
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ cursor: 'pointer' }} onClick={() => window.location.href = '/animals/new'}>
                <CardContent>
                  <Typography variant="h6">Neues Tier aufnehmen</Typography>
                  <Typography color="textSecondary">
                    Tier registrieren und dokumentieren
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          )}
          
          {(user?.role === 'hotliner' || user?.role === 'admin') && (
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ cursor: 'pointer' }} onClick={() => window.location.href = '/calls/new'}>
                <CardContent>
                  <Typography variant="h6">Anruf dokumentieren</Typography>
                  <Typography color="textSecondary">
                    Neuen Anruf erfassen
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          )}

          {(user?.role === 'fahrer' || user?.role === 'hotliner' || user?.role === 'admin') && (
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ cursor: 'pointer' }} onClick={() => window.location.href = '/missions/new'}>
                <CardContent>
                  <Typography variant="h6">Neuer Einsatz</Typography>
                  <Typography color="textSecondary">
                    Einsatz planen und zuweisen
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          )}
        </Grid>
      </Box>
    </Box>
  );
};

export default Dashboard;