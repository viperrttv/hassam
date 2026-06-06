import { z } from "zod";

export const IntakeSchema = z.object({
  operatorName: z.string()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name exceeds threshold.")
    .trim(),
  corporateEntity: z.string()
    .min(2, "Company must be at least 2 characters.")
    .max(120, "Entity exceeds threshold.")
    .trim(),
  secureEmail: z.string()
    .email("Invalid institutional email structure.")
    .max(254)
    .toLowerCase()
    .trim(),
  eventDate: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must match YYYY-MM-DD format."),
  assignmentScope: z.enum(['Summit Capture', 'Brand Activation', 'Institutional Archive']),
  briefTextarea: z.string()
    .min(10, "Brief must contain at least 10 descriptive characters.")
    .max(2000, "Brief exceeds maximum storage size.")
    .trim()
}).strict();

export type IntakeRequest = z.infer<typeof IntakeSchema>;

export interface PortfolioItem {
  id: string;
  category: "Summit Capture" | "Brand Activation" | "Institutional Archive";
  categoryLabel: string;
  year: string;
  title: string;
  payloadCount: number;
  description: string;
  location: string;
  client: string;
  imageUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export interface TimelineNode {
  timeOffset: string;
  phaseName: string;
  title: string;
  description: string;
}
