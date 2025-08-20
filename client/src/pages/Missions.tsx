import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  TextField,
  MenuItem,
  Fab,
  IconButton,
} from '@mui/material';
import { Add, LocationOn, Person, Schedule } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

interface Mission {
  id: number;
  title: string;
  description?: string;
  location: string;
  priority: string;
  status: string;
  driver_name?: string;
  creator_name?: string;
  created_at: string;
  completed_at?: string;
  notes?: string;
}

const Missions: React.FC = () => {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [filteredMissions, setFilteredMissions] = useState<Mission[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    fetchMissions();
  }, []);

  useEffect(() => {
    let filtered = missions;
    
    if (statusFilter) {
      filtered = filtered.filter(mission => mission.status === statusFilter);
    }
    
    if (priorityFilter) {
      filtered = filtered.filter(mission => mission.priority === priorityFilter);
    }
    
    setFilteredMissions(filtered);
  }, [missions, statusFilter, priorityFilter]);

  const fetchMissions = async () => {
    try {
      const response = await axios.get('/api/missions');
      setMissions(response.data);
    } catch (error) {
      console.error('Fehler beim Laden der Einsätze:', error);
    }
  };

  const updateMissionStatus = async (missionId: number, status: string, notes?: string) => {
    try {
      await axios.put(`/api/missions/${missionId}/status`, { status, notes });
      fetchMissions();
    } catch (error) {
      console.error('Fehler beim Aktualisieren des Einsatzes:', error);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'niedrig': return 'success';
      case 'mittel': return 'warning';
      case 'hoch': return 'error';
      case 'notfall': return 'error';
      default: return 'default';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'offen': return 'default';
      case 'unterwegs': return 'info';
      case 'vor_ort': return 'warning';
      case 'abgeschlossen': return 'success';
      case 'abgebrochen': return 'error';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'offen': return 'Offen';
      case 'unterwegs': return 'Unterwegs';
      case 'vor_ort': return 'Vor Ort';
      case 'abgeschlossen': return 'Abgeschlossen';
      case 'abgebrochen': return 'Abgebrochen';
      default: return status;
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'niedrig': return 'Niedrig';
      case 'mittel': return 'Mittel';
      case 'hoch': return 'Hoch';
      case 'notfall': return 'NOTFALL';
      default: return priority;
    }
  };

  const canUpdateStatus = (mission: Mission) => {
    return user?.role === 'fahrer' || user?.role === 'admin' || 
           (user?.role === 'hotliner' && mission.status === 'offen');
  };

  const getNextStatus = (currentStatus: string) => {
    switch (currentStatus) {
      case 'offen': return 'unterwegs';
      case 'unterwegs': return 'vor_ort';
      case 'vor_ort': return 'abgeschlossen';
      default: return null;
    }
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          Einsätze ({filteredMissions.length})
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/missions/new')}
          sx={{ display: { xs: 'none', sm: 'flex' } }}
        >
          Neuer Einsatz
        </Button>
      </Box>

      {/* Filter */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            select
            fullWidth
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="">Alle</MenuItem>
            <MenuItem value="offen">Offen</MenuItem>
            <MenuItem value="unterwegs">Unterwegs</MenuItem>
            <MenuItem value="vor_ort">Vor Ort</MenuItem>
            <MenuItem value="abgeschlossen">Abgeschlossen</MenuItem>
            <MenuItem value="abgebrochen">Abgebrochen</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            select
            fullWidth
            label="Priorität"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <MenuItem value="">Alle</MenuItem>
            <MenuItem value="niedrig">Niedrig</MenuItem>
            <MenuItem value="mittel">Mittel</MenuItem>
            <MenuItem value="hoch">Hoch</MenuItem>
            <MenuItem value="notfall">Notfall</MenuItem>
          </TextField>
        </Grid>
      </Grid>

      {/* Einsatz-Karten */}
      <Grid container spacing={3}>
        {filteredMissions.map((mission) => (
          <Grid item xs={12} md={6} lg={4} key={mission.id}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                  <Typography variant="h6" component="h2">
                    {mission.title}
                  </Typography>
                  <Box display="flex" gap={1} flexWrap="wrap">
                    <Chip
                      label={getPriorityText(mission.priority)}
                      color={getPriorityColor(mission.priority) as any}
                      size="small"
                    />
                    <Chip
                      label={getStatusText(mission.status)}
                      color={getStatusColor(mission.status) as any}
                      size="small"
                    />
                  </Box>
                </Box>

                {mission.description && (
                  <Typography variant="body2" color="textSecondary" paragraph>
                    {mission.description}
                  </Typography>
                )}

                <Box display="flex" alignItems="center" mb={1}>
                  <LocationOn fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2" color="textSecondary">
                    {mission.location}
                  </Typography>
                </Box>

                {mission.driver_name && (
                  <Box display="flex" alignItems="center" mb={1}>
                    <Person fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" color="textSecondary">
                      Fahrer: {mission.driver_name}
                    </Typography>
                  </Box>
                )}

                <Box display="flex" alignItems="center" mb={2}>
                  <Schedule fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2" color="textSecondary">
                    {new Date(mission.created_at).toLocaleString('de-DE')}
                  </Typography>
                </Box>

                {mission.notes && (
                  <Typography variant="body2" sx={{ fontStyle: 'italic', mb: 2 }}>
                    Notizen: {mission.notes}
                  </Typography>
                )}

                {canUpdateStatus(mission) && getNextStatus(mission.status) && (
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => updateMissionStatus(mission.id, getNextStatus(mission.status)!)}
                    fullWidth
                  >
                    {getNextStatus(mission.status) === 'unterwegs' && 'Einsatz starten'}
                    {getNextStatus(mission.status) === 'vor_ort' && 'Vor Ort angekommen'}
                    {getNextStatus(mission.status) === 'abgeschlossen' && 'Einsatz abschließen'}
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredMissions.length === 0 && (
        <Box textAlign="center" py={4}>
          <Typography variant="h6" color="textSecondary">
            Keine Einsätze gefunden
          </Typography>
        </Box>
      )}

      {/* Mobile FAB */}
      <Fab
        color="primary"
        aria-label="add"
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          display: { xs: 'flex', sm: 'none' }
        }}
        onClick={() => navigate('/missions/new')}
      >
        <Add />
      </Fab>
    </Box>
  );
};

export default Missions;