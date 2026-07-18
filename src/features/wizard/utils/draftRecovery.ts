import { formSchema } from '../model/schemas';
import { STEP_DEFINITIONS } from '../model/constants';
import type { FormValues } from '../model/types';

export function clampStep(step: number): number {
  return Math.max(
    0,
    Math.min(STEP_DEFINITIONS.length - 1, Number.isFinite(step) ? Math.trunc(step) : 0),
  );
}
export function nearestValidStep(values: FormValues, requestedStep: number): number {
  const bounded = clampStep(requestedStep);
  if (bounded === 0) return 0;
  if (
    !formSchema.shape.fullName.safeParse(values.fullName).success ||
    !formSchema.shape.contactNumber.safeParse(values.contactNumber).success ||
    !formSchema.shape.email.safeParse(values.email).success
  )
    return 0;
  if (bounded === 1) return 1;
  return formSchema.shape.services.safeParse(values.services).success ? 2 : 1;
}
