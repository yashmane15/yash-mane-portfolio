import { z } from 'zod';
import { normalizePortfolioContent } from '../../src/data/normalizePortfolioContent.js';

const text = (max = 2000) => z.string().trim().max(max);
const url = z.union([z.literal(''), z.string().url(), z.string().regex(/^(?:\/[A-Za-z0-9_./-]*|#[A-Za-z][A-Za-z0-9_-]*)$/)]);
const orderedBase = { id: text(120), visible: z.boolean(), order: z.number().int().min(0).max(9999) };

export const portfolioContentSchema = z.object({
  identity: z.object({ name: text(120), professionalTitle: text(200), tagline: text(500), bio: text(1500), location: text(200), educationStatus: text(300), graduationYear: text(20), currentFocus: text(800) }),
  hero: z.object({ eyebrow: text(100), title: text(120), roleLine: text(200).optional(), roles: z.array(z.object({ id: text(120), text: text(200), order: z.number().int().min(0).max(9999) })).max(30), primaryCtaLabel: text(80), primaryCtaUrl: url, secondaryCtaLabel: text(80) }),
  social: z.object({ email: z.string().email(), github: url, linkedin: url, leetcode: url, resumeUrl: url, customLinks: z.array(z.object({ ...orderedBase, label: text(100), url })).max(30) }),
  skillGroups: z.array(z.object({ ...orderedBase, title: text(120), skills: z.array(z.object({ ...orderedBase, name: text(100) })).max(100) })).max(30),
  projects: z.array(z.object({ ...orderedBase, title: text(200), type: text(150), status: text(200), year: text(20), summary: text(1000), description: text(3000), technologies: z.array(text(100)).max(50), highlights: z.array(text(300)).max(50), liveUrl: url, repositoryUrl: url })).max(100),
  journey: z.array(z.object({ ...orderedBase, year: text(30), title: text(200), subtitle: text(200), description: text(1500), type: text(80) })).max(100),
  achievements: z.array(z.object({ ...orderedBase, title: text(250), issuer: text(200), year: text(30), description: text(1500) })).max(100),
  blogs: z.array(z.object({ ...orderedBase, type: text(80), category: text(100), title: text(300), summary: text(2000), authors: z.array(text(160)).max(30), institution: text(300), date: text(80), pdfUrl: url, sections: z.array(z.object({ id: text(120), heading: text(200), body: text(10000) })).max(100) })).max(100),
  github: z.object({ username: text(100), profileUrl: url, showLiveStats: z.boolean() }),
  terminal: z.object({ skillsLabel: text(160), projectsLabel: text(160), statusText: text(300) }),
  toraKnowledge: z.object({ enabled: z.boolean(), additionalVerifiedFacts: z.array(z.object({ id: text(120), text: text(500), order: z.number().int().min(0).max(9999) })).max(50) }),
}).strict();

export function validatePortfolioContent(value) {
  return portfolioContentSchema.safeParse(normalizePortfolioContent(value));
}
