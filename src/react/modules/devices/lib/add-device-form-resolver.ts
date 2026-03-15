import { ERRORS } from '@/shared/constants/errors';
import { REGEX } from '@/shared/constants/regex';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const FIELDS_RESTRICTIONS = {
  name: {
    min: 1,
    max: 255,
  },
  ip: {
    min: 7,
    max: 15,
  },
};

const addDeviceSchema = z.object({
  name: z
    .string()
    .min(FIELDS_RESTRICTIONS.name.min, ERRORS.minString(FIELDS_RESTRICTIONS.name.min))
    .max(FIELDS_RESTRICTIONS.name.max, ERRORS.minString(FIELDS_RESTRICTIONS.name.max)),
  ip: z
    .string()
    .min(FIELDS_RESTRICTIONS.ip.min, ERRORS.minString(FIELDS_RESTRICTIONS.ip.min))
    .max(FIELDS_RESTRICTIONS.ip.max, ERRORS.minString(FIELDS_RESTRICTIONS.ip.max))
    .regex(REGEX.ipAddress, ERRORS.invalidPatter('XXX.XXX.XXX.XXX, где X - число от 0 до 255')),
});

export const addDeviceFormResolver = zodResolver(addDeviceSchema);

export type AddDeviceFormType = z.infer<typeof addDeviceSchema>;

export const addDeviceFormDefaultValues: AddDeviceFormType = {
  name: '',
  ip: '',
};

