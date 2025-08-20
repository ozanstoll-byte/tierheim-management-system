import React, { useState } from 'react';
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

interface CallFormData {
  caller_name: string;
  caller_phone: string;
  subject: string;
  description: string;
  priority: string;
}

const CallForm: React.FC = () => {
  const [formData, setFormData] = useState<CallFormData>({
    caller_name: '',
    caller_phone: '',
    subject: '',
    description: '',
    priority: 'mittel',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await axios.post('/api/calls', formData);
      setSuccess('Anruf erfolgreich dokumentiert');
      
      setTimeout(() => {
        navigate('/calls');
      }, 1500);
    } catch (error) {
      setError('Fehler beim Speichern des Anrufs');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Anruf dokumentieren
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
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Name des Anrufers"
                name="caller_name"
                value={formData.caller_name}
                onChange={handleChange}
                placeholder="Vor- und Nachname (optional)"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Telefonnummer"
                name="caller_phone"
                value={formData.caller_phone}
                onChange={handleChange}
                placeholder="Rückrufnummer (optional)"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Betreff"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Kurze Zusammenfassung des Anliegens"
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

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={6}
                label="Beschreibung"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Detaillierte Beschreibung des Anliegens, Situation, erforderliche Maßnahmen..."
              />
            </Grid>

            <Grid item xs={12}>
              <Box display="flex" gap={2} justifyContent="flex-end">
                <Button
                  variant="outlined"
                  onClick={() => navigate('/calls')}
                >
                  Abbrechen
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                >
                  {loading ? 'Speichern...' : 'Anruf dokumentieren'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
};

export default CallForm;