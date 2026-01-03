/**
 * OpportunityCard component
 * Displays a single opportunity (job) in a card format
 */

'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Link,
} from '@mui/material';
import { Opportunity } from '@/lib/types';

interface OpportunityCardProps {
  opportunity: Opportunity;
}

export default function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const organization = opportunity.organizations?.[0];
  const location = opportunity.locations?.[0];
  const compensation = opportunity.compensation;

  return (
    <Card sx={{ mb: 2, '&:hover': { boxShadow: 4 } }}>
      <CardContent>
        <Typography variant="h6" component="h3" gutterBottom>
          {opportunity.objective || 'No title'}
        </Typography>

        {organization && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            {organization.picture && (
              <Box
                component="img"
                src={organization.picture}
                alt={organization.name}
                sx={{ width: 32, height: 32, borderRadius: '50%' }}
              />
            )}
            <Typography variant="body1" color="primary">
              {organization.name}
            </Typography>
          </Box>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
          {location && (
            <Typography variant="body2" color="text.secondary">
              <strong>Location:</strong> {location.name}
            </Typography>
          )}

          {opportunity.remote !== undefined && (
            <Typography variant="body2" color="text.secondary">
              <strong>Remote:</strong> {opportunity.remote ? 'Yes' : 'No'}
            </Typography>
          )}

          {compensation && (
            <Typography variant="body2" color="text.secondary">
              <strong>Compensation:</strong>{' '}
              {compensation.minAmount && compensation.maxAmount
                ? `${compensation.currency} ${compensation.minAmount} - ${compensation.maxAmount} ${compensation.periodicity}`
                : compensation.minAmount
                ? `${compensation.currency} ${compensation.minAmount}+ ${compensation.periodicity}`
                : 'Not specified'}
            </Typography>
          )}

          {opportunity.type && (
            <Typography variant="body2" color="text.secondary">
              <strong>Type:</strong> {opportunity.type}
            </Typography>
          )}

          {opportunity.status && (
            <Chip
              label={opportunity.status}
              size="small"
              color={opportunity.status === 'open' ? 'success' : 'default'}
              sx={{ width: 'fit-content' }}
            />
          )}
        </Box>

        {opportunity.skills && opportunity.skills.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              <strong>Skills:</strong>
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {opportunity.skills.map((skill, index) => (
                <Chip
                  key={index}
                  label={`${skill.name}${skill.experience ? ` (${skill.experience})` : ''}`}
                  size="small"
                  variant="outlined"
                />
              ))}
            </Box>
          </Box>
        )}

        {opportunity.id && (
          <Box sx={{ mt: 2 }}>
            <Link
              href={`https://torre.co/jobs/${opportunity.id}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Torre
            </Link>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

