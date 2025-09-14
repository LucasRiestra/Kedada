import { z } from 'zod';

export const EventTypeSchema = z.enum(['Fiestas', 'Festivales', 'Espectáculos', 'Exposiciones']);

export const EventSchema = z.object({
  title: z.string().nullable().optional(),
  imageUrl: z.string().nullable().optional(),
  imageAlt: z.string().nullable().optional(),
  startDate: z.string().nullable().optional(),
  endDate: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  period: z.string().nullable().optional(),
  category: z.string().nullable().optional(),
  type: EventTypeSchema.nullable().optional(),
});

export const ApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.array(EventSchema),
  message: z.string().optional(),
  error: z.string().optional(),
  cached: z.boolean().optional(),
  lastUpdate: z.string().optional(),
});

export type EventType = z.infer<typeof EventTypeSchema>;
export type Event = z.infer<typeof EventSchema>;
export type ApiResponse = z.infer<typeof ApiResponseSchema>;