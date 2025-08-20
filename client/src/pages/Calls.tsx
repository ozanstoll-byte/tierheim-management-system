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
} from '@mui/material';
import { Add, Phone, Person, Schedule } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

interface Call {
  id: number;
  caller_name?: string;
  caller_phone?: string;
  subject: string;
  description?: string;
  priority: string;
  status: string;
  handler_name?: string;
  created_at: string;
  resolved_at?: string;
  notes?: string;
}

const Calls: React.FC = () => {
  const [calls, setCalls] = useState<Call[]>([]);
  const [filteredCalls, setFilteredCalls] = useState<Call[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    fetchCalls();
  }, []);

  useEffect(() => {
    let filtered = calls;
    
    if (statusFilter) {
      filtered = filtered.filter(call => call.status === statusFilter);
    }
    
    if (priorityFilter) {
      filtered = filtered.filter(call => call.priority === priorityFilter);
    }
    
    setFilteredCalls(filtered);
  }, [calls, statusFilter, priorityFilter]);

  const fetchCalls = async () => {
    try {
      const response = await axios.get('/api/calls');
      setCalls(response.data);
    } catch (error) {
      console.error('Fehler beim Laden der Anrufe:', error);
    }
  };

  const updateCallStatus = async (callId: number, status: string, notes?: string) => {
    try {
      await axios.put(`/api/calls/${callId}`, { status, notes });
      fetchCalls();
    } catch (error) {
      console.error('Fehler beim Aktualisieren des Anrufs:', error);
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
      case 'bearbeitung': return 'info';
      case 'abgeschlossen': return 'success';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'offen': return 'Offen';
      case 'bearbeitung': return 'In Bearbeitung';
      case 'abgeschlossen': return 'Abgeschlossen';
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

  const canUpdateStatus = () => {
    return user?.role === 'hotliner' || user?.role === 'admin';
  };

  const getNextStatus = (currentStatus: string) => {
    switch (currentStatus) {
      case 'offen': return 'bearbeitung';
      case 'bearbeitung': return 'abgeschlossen';
      default: return null;
    }
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          Anrufe ({filteredCalls.length})
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/calls/new')}
          sx={{ display: { xs: 'none', sm: 'flex' } }}
        >
          Neuer Anruf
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
            <MenuItem value="bearbeitung">In Bearbeitung</MenuItem>
            <MenuItem value="abgeschlossen">Abgeschlossen</MenuItem>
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

      {/* Anruf-Karten */}
      <Grid container spacing={3}>
        {filteredCalls.map((call) => (
          <Grid item xs={12} md={6} lg={4} key={call.id}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                  <Typography variant="h6" component="h2">
                    {call.subject}
                  </Typography>
                  <Box display="flex" gap={1} flexWrap="wrap">
                    <Chip
                      label={getPriorityText(call.priority)}
                      color={getPriorityColor(call.priority) as any}
                      size="small"
                    />
                    <Chip
                      label={getStatusText(call.status)}
                      color={getStatusColor(call.status) as any}
                      size="small"
                    />
                  </Box>
                </Box>

                {call.description && (
                  <Typography variant="body2" color="textSecondary" paragraph>
                    {call.description}
                  </Typography>
                )}

                {call.caller_name && (
                  <Box display="flex" alignItems="center" mb={1}>
                    <Person fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" color="textSecondary">
                      {call.caller_name}
                    </Typography>
                  </Box>
                )}

                {call.caller_phone && (
                  <Box display="flex" alignItems="center" mb={1}>
                    <Phone fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                    <Typography variant="body2" color="textSecondary">
                      {call.caller_phone}
                    </Typography>
                  </Box>
                )}

                <Box display="flex" alignItems="center" mb={1}>
                  <Schedule fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2" color="textSecondary">
                    {new Date(call.created_at).toLocaleString('de-DE')}
                  </Typography>
                </Box>

                {call.handler_name && (
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                    Bearbeiter: {call.handler_name}
                  </Typography>
                )}

                {call.notes && (
                  <Typography variant="body2" sx={{ fontStyle: 'italic', mb: 2 }}>
                    Notizen: {call.notes}
                  </Typography>
                )}

                {canUpdateStatus() && getNextStatus(call.status) && (
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => updateCallStatus(call.id, getNextStatus(call.status)!)}
                    fullWidth
                  >
                    {getNextStatus(call.status) === 'bearbeitung' && 'Bearbeitung starten'}
                    {getNextStatus(call.status) === 'abgeschlossen' && 'Anruf abschließen'}
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredCalls.length === 0 && (
        <Box textAlign="center" py={4}>
          <Typography variant="h6" color="textSecondary">
            Keine Anrufe gefunden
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
        onClick={() => navigate('/calls/new')}
      >
        <Add />
      </Fab>
    </Box>
  );
};

export default Calls;