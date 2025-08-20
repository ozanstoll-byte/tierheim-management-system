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
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

interface AnimalFormData {
  name: string;
  species: string;
  breed: string;
  age: number | '';
  gender: string;
  status: string;
  description: string;
  medical_notes: string;
  microchip: string;
}

const AnimalForm: React.FC = () => {
  const [formData, setFormData] = useState<AnimalFormData>({
    name: '',
    species: '',
    breed: '',
    age: '',
    gender: '',
    status: 'aufgenommen',
    description: '',
    medical_notes: '',
    microchip: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) {
      fetchAnimal();
    }
  }, [id, isEdit]);

  const fetchAnimal = async () => {
    try {
      const response = await axios.get(`/api/animals/${id}`);
      const animal = response.data;
      setFormData({
        name: animal.name || '',
        species: animal.species || '',
        breed: animal.breed || '',
        age: animal.age || '',
        gender: animal.gender || '',
        status: animal.status || 'aufgenommen',
        description: animal.description || '',
        medical_notes: animal.medical_notes || '',
        microchip: animal.microchip || '',
      });
    } catch (error) {
      setError('Fehler beim Laden der Tierdaten');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' ? (value === '' ? '' : parseInt(value)) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isEdit) {
        await axios.put(`/api/animals/${id}`, formData);
        setSuccess('Tier erfolgreich aktualisiert');
      } else {
        await axios.post('/api/animals', formData);
        setSuccess('Tier erfolgreich erstellt');
      }
      
      setTimeout(() => {
        navigate('/animals');
      }, 1500);
    } catch (error) {
      setError('Fehler beim Speichern des Tiers');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {isEdit ? 'Tier bearbeiten' : 'Neues Tier aufnehmen'}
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
                required
                fullWidth
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                required
                select
                fullWidth
                label="Tierart"
                name="species"
                value={formData.species}
                onChange={handleChange}
              >
                <MenuItem value="Hund">Hund</MenuItem>
                <MenuItem value="Katze">Katze</MenuItem>
                <MenuItem value="Kaninchen">Kaninchen</MenuItem>
                <MenuItem value="Vogel">Vogel</MenuItem>
                <MenuItem value="Reptil">Reptil</MenuItem>
                <MenuItem value="Sonstige">Sonstige</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Rasse"
                name="breed"
                value={formData.breed}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Alter (Jahre)"
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                inputProps={{ min: 0, max: 50 }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                required
                select
                fullWidth
                label="Geschlecht"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <MenuItem value="männlich">Männlich</MenuItem>
                <MenuItem value="weiblich">Weiblich</MenuItem>
                <MenuItem value="unbekannt">Unbekannt</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                required
                select
                fullWidth
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <MenuItem value="aufgenommen">Aufgenommen</MenuItem>
                <MenuItem value="vermittelt">Vermittelt</MenuItem>
                <MenuItem value="behandlung">In Behandlung</MenuItem>
                <MenuItem value="verstorben">Verstorben</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Mikrochip-Nummer"
                name="microchip"
                value={formData.microchip}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Beschreibung"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Charakter, Besonderheiten, Verhalten..."
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Medizinische Notizen"
                name="medical_notes"
                value={formData.medical_notes}
                onChange={handleChange}
                placeholder="Behandlungen, Medikamente, Allergien..."
              />
            </Grid>

            <Grid item xs={12}>
              <Box display="flex" gap={2} justifyContent="flex-end">
                <Button
                  variant="outlined"
                  onClick={() => navigate('/animals')}
                >
                  Abbrechen
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                >
                  {loading ? 'Speichern...' : (isEdit ? 'Aktualisieren' : 'Erstellen')}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
};

export default AnimalForm;