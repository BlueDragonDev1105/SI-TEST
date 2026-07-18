import { Stack, TextField, Typography } from '@mui/material';
import { useFormContext } from 'react-hook-form';
import type { FormValues } from '../model/types';

export function UserInfoStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FormValues>();
  return (
    <Stack spacing={2.5} component="section" aria-labelledby="user-info-title">
      <Typography id="user-info-title" component="h2">
        Tell us about you
      </Typography>
      <Typography variant="body2" color="text.secondary">
        We will use these details to prepare your request and keep you updated.
      </Typography>
      <TextField
        label="Full name"
        autoComplete="name"
        {...register('fullName')}
        error={Boolean(errors.fullName)}
        helperText={errors.fullName?.message}
        slotProps={{ htmlInput: { 'aria-describedby': 'fullName-helper-text' } }}
      />
      <TextField
        label="Contact number"
        autoComplete="tel"
        placeholder="(555) 123-4567"
        {...register('contactNumber')}
        error={Boolean(errors.contactNumber)}
        helperText={errors.contactNumber?.message}
        slotProps={{ htmlInput: { 'aria-describedby': 'contactNumber-helper-text' } }}
      />
      <TextField
        label="Email address"
        type="email"
        autoComplete="email"
        {...register('email')}
        error={Boolean(errors.email)}
        helperText={errors.email?.message}
        slotProps={{ htmlInput: { 'aria-describedby': 'email-helper-text' } }}
      />
    </Stack>
  );
}
