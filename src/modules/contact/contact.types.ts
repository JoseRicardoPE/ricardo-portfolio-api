import type { z } from 'zod';
import type { contactMessageSchema } from './contact.validation.js';

export type CreateContactMessageInput = z.infer<typeof contactMessageSchema>;
