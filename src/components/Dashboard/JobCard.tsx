/**
 * JobCard component
 * Displays a Torre entity (person or organization) in a card format
 */

'use client';

import { Card, CardContent, Typography, Box, Avatar, Chip } from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import { TorreEntity } from '@/lib/types';

interface JobCardProps {
  entity: TorreEntity;
}

export default function JobCard({ entity }: JobCardProps) {
  const headline = entity.professionalHeadline || 'No headline available';
  const skills = entity.skills?.slice(0, 5) || []; // Show top 5 skills

  return (
    <Card sx={{ mb: 2, '&:hover': { boxShadow: 4 } }}>
      <CardContent>
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Avatar
            src={entity.imageUrl || entity.picture || '/images/upstox_logo_crcmlt.jpg'}
            alt={entity.name}
            sx={{ width: 64, height: 64 }}
          />
          <Box sx={{ flexGrow: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <Typography 
                variant="h6" 
                component="h3" 
                sx={{ 
                  color: '#e0e0e0', // Brighter color for name (gray 300)
                  fontWeight: 600,
                }}
              >
                {entity.name}
              </Typography>
              {entity.verified && (
                <CheckCircle 
                  sx={{ 
                    color: '#cddc39', // Lime green checkmark
                    fontSize: 20,
                  }} 
                />
              )}
            </Box>
            {entity.username && (
              <Typography variant="body2" color="text.secondary" gutterBottom>
                @{entity.username}
              </Typography>
            )}
            <Typography variant="body2" color="text.secondary">
              {headline}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
          {entity.organizations && entity.organizations.length > 0 && (
            <Typography variant="body2" color="text.secondary">
              <strong>Organizations:</strong>{' '}
              {entity.organizations.map((org) => org.name).join(', ')}
            </Typography>
          )}
        </Box>

        {skills.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              <strong>Top Skills:</strong>
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {skills.map((skill, index) => (
                <Chip
                  key={index}
                  label={skill.name}
                  size="small"
                  variant="outlined"
                />
              ))}
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
