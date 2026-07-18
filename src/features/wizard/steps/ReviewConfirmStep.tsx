import { useWatch, useFormContext } from 'react-hook-form';
import { Box, Divider, List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import type { FormValues } from '../model/types';

export function ReviewConfirmStep() {
  const { control } = useFormContext<FormValues>();
  const values = useWatch({ control });
  return (
    <Stack spacing={3} component="section" aria-labelledby="review-title">
      <Box>
        <Typography id="review-title" component="h2">
          Review your request
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
          Everything below is read-only. Use Back to make changes.
        </Typography>
      </Box>
      <Box>
        <Typography variant="overline" color="text.secondary">
          Contact
        </Typography>
        <List disablePadding>
          <ListItem disableGutters>
            <ListItemText primary="Full name" secondary={values.fullName || 'Not provided'} />
          </ListItem>
          <ListItem disableGutters>
            <ListItemText
              primary="Contact number"
              secondary={values.contactNumber || 'Not provided'}
            />
          </ListItem>
          <ListItem disableGutters>
            <ListItemText primary="Email" secondary={values.email || 'Not provided'} />
          </ListItem>
        </List>
      </Box>
      <Divider />
      <Box>
        <Typography variant="overline" color="text.secondary">
          Services and items
        </Typography>
        {values.services?.length ? (
          <List disablePadding>
            {values.services.map((service, index) => (
              <ListItem key={`${service.name}-${index}`} disableGutters>
                <ListItemText
                  primary={`${service.name} x ${service.quantity}`}
                  secondary={service.notes || 'No notes'}
                />
              </ListItem>
            ))}
          </List>
        ) : (
          <Typography variant="body2" sx={{ mt: 1 }}>
            No services added.
          </Typography>
        )}
      </Box>
    </Stack>
  );
}
