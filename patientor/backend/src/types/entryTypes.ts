import {z} from 'zod';

export const HealthCheckRating = {
    Healthy: 0,
    LowRisk: 1,
    HighRisk: 2,
    CriticalRisk: 3,
} as const;

export type HealthCheckRating = typeof HealthCheckRating[keyof typeof HealthCheckRating];

export const NewBaseEntrySchema = z.object({
    description: z.string(),
    date: z.iso.date(),
    specialist: z.string(),
    diagnosisCodes: z.optional(z.array(z.string()))
});

export const NewHealthCheckEntrySchema = NewBaseEntrySchema.extend({
    type: z.literal('HealthCheck'),
    healthCheckRating: z.union([
        z.literal(HealthCheckRating.Healthy),
        z.literal(HealthCheckRating.LowRisk),
        z.literal(HealthCheckRating.HighRisk),
        z.literal(HealthCheckRating.CriticalRisk),
    ])
});

export const NewOccupationalHealthcareEntrySchema = NewBaseEntrySchema.extend({
    type: z.literal('OccupationalHealthcare'),
    employerName: z.string(),
    sickLeave: z.optional(z.object({
        startDate: z.iso.date(),
        endDate: z.iso.date(),
    }))
});

export const NewHospitalEntrySchema = NewBaseEntrySchema.extend({
    type: z.literal('Hospital'),
    discharge: z.object({
        date: z.iso.date(),
        criteria: z.string(),
    })
});

export const NewEntrySchema = z.union([NewHospitalEntrySchema, NewOccupationalHealthcareEntrySchema, NewHealthCheckEntrySchema]);

export type NewHealthCheckEntry = z.infer<typeof NewHealthCheckEntrySchema>;
export type NewHospitalEntry = z.infer<typeof NewHospitalEntrySchema>;
export type NewOccupationalHealthcareEntry = z.infer<typeof NewOccupationalHealthcareEntrySchema>;


interface HealthCheckEntry extends NewHealthCheckEntry {
    id: string;
}

interface HospitalEntry extends NewHospitalEntry{
    id: string;
}

interface OccupationalHealthcareEntry extends NewOccupationalHealthcareEntry {
    id: string;
}

export type Entry =
    | HospitalEntry
    | OccupationalHealthcareEntry
    | HealthCheckEntry;