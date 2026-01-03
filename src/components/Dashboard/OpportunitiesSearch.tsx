/**
 * OpportunitiesSearch component
 * Form to search for opportunities (jobs) with remote filter
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Typography,
  Button,
  Container,
  Paper,
  Grid,
  Alert,
  CircularProgress,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { Opportunity, OpportunitySearchRequest } from '@/lib/types';
import OpportunityCard from './OpportunityCard';

export default function OpportunitiesSearch() {
  // Query parameters (hidden from UI, used in backend call)
  const currency = 'USD';
  const periodicity: 'hourly' | 'monthly' | 'yearly' = 'hourly';
  const lang = 'en';
  const size = 10;
  const contextFeature = 'job_feed';

  // Filters state
  const [remote, setRemote] = useState<string>('');

  // Results state
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Build the search request
      const andFilters: OpportunitySearchRequest['and'] = [];

      // Remote filter
      if (remote === 'yes' || remote === 'no') {
        andFilters.push({
          remote: {
            term: remote,
          },
        });
      }

      // Status filter (always open)
      andFilters.push({
        status: {
          code: 'open',
        },
      });

      const searchRequest: OpportunitySearchRequest = {
        and: andFilters,
      };

      const queryParams = {
        currency,
        periodicity,
        lang,
        size,
        contextFeature,
      };

      const requestBody = { searchRequest, queryParams };
      
      console.log('[OpportunitiesSearch] REST API Call:');
      console.log('  URL: /api/torre/opportunities');
      console.log('  Method: POST');
      console.log('  Headers: { "Content-Type": "application/json" }');
      console.log('  Request Body:', JSON.stringify(requestBody, null, 2));
      console.log('  Full Request:', {
        url: '/api/torre/opportunities',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: requestBody,
      });

      const response = await fetch('/api/torre/opportunities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();
      
      console.log('[OpportunitiesSearch] REST API Response:');
      console.log('  Status:', response.status);
      console.log('  Status Text:', response.statusText);
      console.log('  Response Data:', JSON.stringify(data, null, 2));

      if (data.success) {
        setOpportunities(data.opportunities || []);
      } else {
        setError(data.error || 'Failed to search opportunities');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [remote]);

  // Auto-search when remote filter changes
  useEffect(() => {
    if (remote !== '') {
      handleSearch();
    }
  }, [remote, handleSearch]);

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 3, color: '#e0e0e0' }}>
        Torre Opportunities Results
      </Typography>

      <Paper elevation={2} sx={{ p: 3, mb: 3, backgroundColor: '#383b40' }}>
        <Grid container spacing={3} alignItems="center">
          {/* Remote Filter */}
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth>
              <InputLabel sx={{ color: '#a9a9a9' }}>Remote</InputLabel>
              <Select
                value={remote}
                onChange={(e) => setRemote(e.target.value)}
                label="Remote"
                sx={{
                  color: '#a9a9a9',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#616161',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#cddc39',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#cddc39',
                  },
                }}
              >
                <MenuItem value="">Any</MenuItem>
                <MenuItem value="yes">Yes</MenuItem>
                <MenuItem value="no">No</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Button
              onClick={handleSearch}
              variant="contained"
              color="secondary"
              size="large"
              startIcon={loading ? <CircularProgress size={20} /> : <Search />}
              disabled={loading}
            >
              {loading ? 'Searching...' : 'Search Opportunities'}
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading && (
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
      )}

      {!loading && opportunities.length > 0 && (
        <Box>
          <Typography variant="h5" gutterBottom sx={{ mb: 2, color: '#a9a9a9' }}>
            Results ({opportunities.length})
          </Typography>
          {opportunities.map((opportunity) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} />
          ))}
        </Box>
      )}

      {!loading && opportunities.length === 0 && !error && remote !== '' && (
        <Paper sx={{ p: 4, textAlign: 'center', backgroundColor: '#383b40' }}>
          <Typography variant="body1" sx={{ color: '#a9a9a9' }}>
            No opportunities found for the selected filter.
          </Typography>
        </Paper>
      )}

      {!loading && opportunities.length === 0 && !error && remote === '' && (
        <Paper sx={{ p: 4, textAlign: 'center', backgroundColor: '#383b40' }}>
          <Typography variant="body1" sx={{ color: '#a9a9a9' }}>
            Select a remote filter to search for opportunities.
          </Typography>
        </Paper>
      )}
    </Container>
  );
}
