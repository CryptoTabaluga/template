/**
 * Dashboard page
 * Protected route that displays the jobs list and opportunities search
 * Access is controlled by middleware.ts
 */

'use client';

import { useState } from 'react';
import { Box, Tabs, Tab, Container } from '@mui/material';
import JobsList from '@/components/Dashboard/JobsList';
import OpportunitiesSearch from '@/components/Dashboard/OpportunitiesSearch';

export default function DashboardPage() {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Box>
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Torre Search" />
          <Tab label="Torre Opportunities" />
        </Tabs>
      </Box>

      {tabValue === 0 && <JobsList />}
      {tabValue === 1 && <OpportunitiesSearch />}
    </Box>
  );
}

