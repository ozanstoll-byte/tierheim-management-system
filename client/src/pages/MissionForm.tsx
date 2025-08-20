import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  Paper,
  Alert,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface MissionFormData {
  title: string;
  description: string;
  location: string;
  priority: string;
  assigned_driver: number | '';
}

interface Driver {
  id: number;
  username: string;
}

const MissionForm: React.FC = () => {
  const [formData, setFormData] = useState<MissionFormData>({
    title: '',
    description: '',
    location: '',
    priority: 'mittel',
    assigned_driver: '',
  });
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    try {
      const response = await axios.get('/api/users/drivers');
      setDrivers(response.data);
    } catch (error) {
      console.error('Fehler beim Laden der Fahrer:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'assigned_driver' ? (value === '' ? '' : parseInt(value)) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await axios.post('/api/missions', formData);
      setSuccess('Einsatz erfolgreich erstellt');
      
      setTimeout(() => {
        navigate('/missions');
      }, 1500);
    } catch (error) {
      setError('Fehler beim Erstellen des Einsatzes');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Neuer Einsatz
      </Typography>

      <Paper sx={{ p: 3, mt: 3 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Titel"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="z.B. Tierrettung in [Ort]"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Ort/Adresse"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Vollständige Adresse oder Beschreibung des Ortes"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                required
                select
                fullWidth
                label="Priorität"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <MenuItem value="niedrig">Niedrig</MenuItem>
                <MenuItem value="mittel">Mittel</MenuItem>
                <MenuItem value="hoch">Hoch</MenuItem>
                <MenuItem value="notfall">Notfall</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Zugewiesener Fahrer"
                name="assigned_driver"
                value={formData.assigned_driver}
                onChange={handleChange}
              >
                <MenuItem value="">Noch nicht zugewiesen</MenuItem>
                {drivers.map(driver => (
                  <MenuItem key={driver.id} value={driver.id}>
                    {driver.username}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Beschreibung"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Detaillierte Beschreibung des Einsatzes, Situation vor Ort, benötigte Ausrüstung..."
              />
            </Grid>

            <Grid item xs={12}>
              <Box display="flex" gap={2} justifyContent="flex-end">
                <Button
                  variant="outlined"
                  onClick={() => navigate('/missions')}
                >
                  Abbrechen
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                >
                  {loading ? 'Erstellen...' : 'Einsatz erstellen'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
};

export default MissionForm;