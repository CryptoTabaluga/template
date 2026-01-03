/**
 * JobsList component
 * Fetches and displays a list of Torre entities (people/organizations) with loading, error, and empty states
 */

'use client';

import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Button,
  Container,
  IconButton,
  Paper,
} from '@mui/material';
import { Add, Remove } from '@mui/icons-material';
import { TorreEntity } from '@/lib/types';
import JobCard from './JobCard';

export default function JobsList() {
  const [entities, setEntities] = useState<TorreEntity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [limit, setLimit] = useState(10);

  const fetchEntities = async (currentLimit: number) => {
    setLoading(true);
    setError(null);

    try {
      // Search for "Renan Peixoto" by default
      const response = await fetch(
        `/api/torre/jobs?query=Renan Peixoto&identityType=person&limit=${currentLimit}`
      );
      const data = await response.json();
      
      console.log('[JobsList] API Response:', data);

      if (data.success) {
        setEntities(data.entities || []);
      } else {
        setError(data.error || 'Failed to load entities');
      }
    } catch (err) {
      setError("Couldn't load entities - try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleIncreaseLimit = () => {
    const newLimit = Math.min(limit + 1, 100);
    setLimit(newLimit);
    fetchEntities(newLimit);
  };

  const handleDecreaseLimit = () => {
    const newLimit = Math.max(limit - 1, 1);
    setLimit(newLimit);
    fetchEntities(newLimit);
  };

  useEffect(() => {
    fetchEntities(limit);
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '200px',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md">
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => fetchEntities(limit)}>
              Retry
            </Button>
          }
          sx={{ mb: 2 }}
        >
          {error}
        </Alert>
      </Container>
    );
  }

  if (entities.length === 0) {
    return (
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: 'center',
            py: 4,
          }}
        >
          <Typography variant="h6" color="text.secondary">
            No entities found.
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ color: '#e0e0e0' }}>
          Torre Search Results
        </Typography>
        <Paper
          elevation={1}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            p: 1,
            backgroundColor: '#cddc39', // Lime green accent
          }}
        >
          <Typography variant="body2" sx={{ minWidth: '80px', textAlign: 'center', color: '#1c1d1f' }}>
            Limit: {limit}
          </Typography>
          <IconButton
            size="small"
            onClick={handleDecreaseLimit}
            disabled={limit <= 1 || loading}
            aria-label="Decrease limit"
            sx={{ color: '#1c1d1f' }} // Same color as Limit counter text
          >
            <Remove />
          </IconButton>
          <IconButton
            size="small"
            onClick={handleIncreaseLimit}
            disabled={limit >= 100 || loading}
            aria-label="Increase limit"
            sx={{ color: '#1c1d1f' }} // Same color as Limit counter text
          >
            <Add />
          </IconButton>
        </Paper>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Showing {entities.length} of up to {limit} result(s) for "Renan Peixoto"
      </Typography>
      {entities.map((entity) => (
        <JobCard key={entity.id} entity={entity} />
      ))}
    </Container>
  );
}

