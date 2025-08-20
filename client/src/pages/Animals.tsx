import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  TextField,
  MenuItem,
  Fab,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface Animal {
  id: number;
  name: string;
  species: string;
  breed?: string;
  age?: number;
  gender: string;
  status: string;
  description?: string;
  intake_date: string;
  image_url?: string;
}

const Animals: React.FC = () => {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [filteredAnimals, setFilteredAnimals] = useState<Animal[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchAnimals();
  }, []);

  useEffect(() => {
    let filtered = animals;
    
    if (statusFilter) {
      filtered = filtered.filter(animal => animal.status === statusFilter);
    }
    
    if (speciesFilter) {
      filtered = filtered.filter(animal => animal.species === speciesFilter);
    }
    
    setFilteredAnimals(filtered);
  }, [animals, statusFilter, speciesFilter]);

  const fetchAnimals = async () => {
    try {
      const response = await axios.get('/api/animals');
      setAnimals(response.data);
    } catch (error) {
      console.error('Fehler beim Laden der Tiere:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'aufgenommen': return 'primary';
      case 'vermittelt': return 'success';
      case 'behandlung': return 'warning';
      case 'verstorben': return 'error';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'aufgenommen': return 'Aufgenommen';
      case 'vermittelt': return 'Vermittelt';
      case 'behandlung': return 'In Behandlung';
      case 'verstorben': return 'Verstorben';
      default: return status;
    }
  };

  const uniqueSpecies = [...new Set(animals.map(animal => animal.species))];

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          Tiere ({filteredAnimals.length})
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/animals/new')}
          sx={{ display: { xs: 'none', sm: 'flex' } }}
        >
          Neues Tier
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
            <MenuItem value="aufgenommen">Aufgenommen</MenuItem>
            <MenuItem value="vermittelt">Vermittelt</MenuItem>
            <MenuItem value="behandlung">In Behandlung</MenuItem>
            <MenuItem value="verstorben">Verstorben</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            select
            fullWidth
            label="Tierart"
            value={speciesFilter}
            onChange={(e) => setSpeciesFilter(e.target.value)}
          >
            <MenuItem value="">Alle</MenuItem>
            {uniqueSpecies.map(species => (
              <MenuItem key={species} value={species}>{species}</MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      {/* Tier-Karten */}
      <Grid container spacing={3}>
        {filteredAnimals.map((animal) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={animal.id}>
            <Card 
              sx={{ 
                height: '100%', 
                cursor: 'pointer',
                '&:hover': { elevation: 4 }
              }}
              onClick={() => navigate(`/animals/${animal.id}/edit`)}
            >
              {animal.image_url && (
                <CardMedia
                  component="img"
                  height="200"
                  image={animal.image_url}
                  alt={animal.name}
                />
              )}
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="start" mb={1}>
                  <Typography variant="h6" component="h2">
                    {animal.name}
                  </Typography>
                  <Chip
                    label={getStatusText(animal.status)}
                    color={getStatusColor(animal.status) as any}
                    size="small"
                  />
                </Box>
                
                <Typography color="textSecondary" gutterBottom>
                  {animal.species} {animal.breed && `• ${animal.breed}`}
                </Typography>
                
                <Typography variant="body2" color="textSecondary">
                  {animal.gender} {animal.age && `• ${animal.age} Jahre`}
                </Typography>
                
                {animal.description && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {animal.description.length > 100 
                      ? `${animal.description.substring(0, 100)}...`
                      : animal.description
                    }
                  </Typography>
                )}
                
                <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
                  Aufgenommen: {new Date(animal.intake_date).toLocaleDateString('de-DE')}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredAnimals.length === 0 && (
        <Box textAlign="center" py={4}>
          <Typography variant="h6" color="textSecondary">
            Keine Tiere gefunden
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
        onClick={() => navigate('/animals/new')}
      >
        <Add />
      </Fab>
    </Box>
  );
};

export default Animals;