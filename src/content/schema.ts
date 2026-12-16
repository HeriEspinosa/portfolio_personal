import { z } from "zod";

const nonEmpty = z.string().trim().min(1);

export const LinkSchema = z.object({
  label: nonEmpty,
  href: z.url(),
});

/**
 * Sección "Sobre mí": presentación, áreas de especialización y stack preferido.
 * Se renderiza en ese mismo orden en la página.
 */
export const AboutSchema = z.object({
  lead: nonEmpty,
  specialties: z.array(nonEmpty).min(1),
  preferredStack: z.array(nonEmpty).min(1),
});

export const ProjectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: nonEmpty,
  tagline: nonEmpty,
  context: nonEmpty,
  /** Opcional: algunos proyectos (p. ej. servicios en uso continuo) no tienen un período definido. */
  period: nonEmpty.optional(),
  highlights: z.array(nonEmpty).min(1).max(4),
  stack: z.array(nonEmpty).min(1),
  metric: z.object({ value: nonEmpty, label: nonEmpty }).optional(),
  links: z.array(LinkSchema).optional(),
  /** Proyecto aún no lanzado: se muestra con un distintivo. */
  upcoming: z.boolean().optional(),
});

export const JobSchema = z.object({
  company: nonEmpty,
  role: nonEmpty,
  period: nonEmpty,
  points: z.array(nonEmpty).min(1),
});

export const StackGroupSchema = z.object({
  group: nonEmpty,
  items: z.array(nonEmpty).min(1),
});

export const CredentialSchema = z.object({
  title: nonEmpty,
  issuer: nonEmpty,
  date: nonEmpty,
  kind: z.enum(["education", "certification"]),
});

export const ProfileSchema = z.object({
  name: nonEmpty,
  headline: nonEmpty,
  intro: nonEmpty,
  about: AboutSchema,
  location: nonEmpty,
  email: z.email(),
  /** Formato E.164, p. ej. +18094325562 */
  phone: z.string().regex(/^\+[1-9]\d{7,14}$/),
  phoneDisplay: nonEmpty,
  links: z.array(LinkSchema).min(1),
  stats: z.array(z.object({ value: nonEmpty, label: nonEmpty })).length(4),
  projects: z.array(ProjectSchema).min(1),
  jobs: z.array(JobSchema).min(1),
  stack: z.array(StackGroupSchema).min(1),
  languages: z.array(z.object({ name: nonEmpty, years: nonEmpty })).min(1),
  credentials: z.array(CredentialSchema).min(1),
});

export type Profile = z.infer<typeof ProfileSchema>;
export type Project = z.infer<typeof ProjectSchema>;
