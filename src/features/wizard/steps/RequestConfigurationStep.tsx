import { memo } from 'react';
import { Controller, useFieldArray, useFormContext, useWatch } from 'react-hook-form';
import {
  Alert,
  Box,
  Button,
  Divider,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import type { FormValues } from '../model/types';

type RowProps = { index: number; id: string; onRemove: (index: number) => void };
const ServiceRow = memo(function ServiceRow({ index, id, onRemove }: RowProps) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<FormValues>();
  const error = errors.services?.[index];
  return (
    <Box
      sx={{
        p: { xs: 1.5, sm: 2 },
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 1,
        bgcolor: 'background.paper',
      }}
    >
      <Stack spacing={1.5}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle2">Item {index + 1}</Typography>
          <IconButton
            type="button"
            aria-label={`Remove item ${index + 1}`}
            onClick={() => onRemove(index)}
            color="error"
            size="small"
          >
            <DeleteOutlineRoundedIcon fontSize="small" />
          </IconButton>
        </Box>
        <TextField
          label="Service or item name"
          {...register(`services.${index}.name`)}
          error={Boolean(error?.name)}
          helperText={error?.name?.message}
          slotProps={{ htmlInput: { 'data-service-id': id } }}
        />
        <Controller
          name={`services.${index}.quantity`}
          control={control}
          render={({ field }) => (
            <TextField
              label="Quantity"
              type="number"
              slotProps={{ htmlInput: { min: 1, max: 999, step: 1 } }}
              {...field}
              value={field.value ?? ''}
              onChange={(event) =>
                field.onChange(event.target.value === '' ? '' : Number(event.target.value))
              }
              error={Boolean(error?.quantity)}
              helperText={error?.quantity?.message}
            />
          )}
        />
        <TextField
          label="Notes (optional)"
          multiline
          minRows={2}
          {...register(`services.${index}.notes`)}
        />
      </Stack>
    </Box>
  );
});

export function RequestConfigurationStep() {
  const { control } = useFormContext<FormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: 'services' });
  const services = useWatch({ control, name: 'services' });
  return (
    <Stack spacing={2.5} component="section" aria-labelledby="request-config-title">
      <Box>
        <Typography id="request-config-title" component="h2">
          Configure your request
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
          Add any services or items you would like included. This section is optional.
        </Typography>
      </Box>
      {fields.length === 0 ? (
        <Alert severity="info" variant="outlined">
          No services added. You can continue with an empty request.
        </Alert>
      ) : (
        <Stack spacing={1.5}>
          {fields.map((field, index) => (
            <ServiceRow key={field.id} id={field.id} index={index} onRemove={remove} />
          ))}
        </Stack>
      )}
      <Divider />
      <Button
        type="button"
        variant="outlined"
        startIcon={<AddRoundedIcon />}
        onClick={() => append({ name: '', quantity: 1, notes: '' })}
      >
        Add service or item
      </Button>
      <Typography variant="caption" color="text.secondary">
        Quantity must be a whole number from 1 to 999.
      </Typography>
      <span aria-hidden="true" style={{ display: 'none' }}>
        {services?.length}
      </span>
    </Stack>
  );
}
