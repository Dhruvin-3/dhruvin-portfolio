import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject.")
    .max(120, "Subject must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  // Honeypot field — real users never fill this out
  companyWebsite: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
