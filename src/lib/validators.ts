import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(2).max(160).optional(),
  message: z.string().trim().min(20).max(2000),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/i, "Slug must contain only letters, numbers and dashes."),
  shortDescription: z.string().trim().min(10).max(220),
  description: z.string().trim().min(40).max(4000),
  category: z.string().trim().min(2).max(80),
  image: z.string().trim().max(500).optional().or(z.literal("")),
  githubUrl: z.string().trim().max(500).optional().or(z.literal("")),
  liveUrl: z.string().trim().max(500).optional().or(z.literal("")),
  featured: z.coerce.boolean(),
  displayOrder: z.coerce.number().int().min(0).max(500),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  technologies: z.string().optional(),
  features: z.string().optional(),
});

export const skillSchema = z.object({
  name: z.string().trim().min(2).max(80),
  category: z.string().trim().min(2).max(80),
  icon: z.string().trim().max(80).optional().or(z.literal("")),
  description: z.string().trim().max(400).optional().or(z.literal("")),
  displayOrder: z.coerce.number().int().min(0).max(500),
  isVisible: z.coerce.boolean(),
});

export const experienceSchema = z.object({
  title: z.string().trim().min(2).max(120),
  organization: z.string().trim().min(2).max(120),
  description: z.string().trim().min(20).max(2000),
  startDate: z.string().trim().max(40).optional().or(z.literal("")),
  endDate: z.string().trim().max(40).optional().or(z.literal("")),
  type: z.string().trim().min(2).max(80),
  displayOrder: z.coerce.number().int().min(0).max(500),
  isVisible: z.coerce.boolean(),
});

export const settingsSchema = z.object({
  siteName: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(2).max(200),
  aboutText: z.string().trim().min(20).max(4000),
  contactEmail: z.string().trim().email(),
  phone: z.string().trim().max(80).optional().or(z.literal("")),
  footerText: z.string().trim().max(400).optional().or(z.literal("")),
  github: z.string().trim().max(300).optional().or(z.literal("")),
  linkedin: z.string().trim().max(300).optional().or(z.literal("")),
  youtube: z.string().trim().max(300).optional().or(z.literal("")),
  instagram: z.string().trim().max(300).optional().or(z.literal("")),
  facebook: z.string().trim().max(300).optional().or(z.literal("")),
});
