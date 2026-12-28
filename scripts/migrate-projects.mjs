/**
 * Seeds the seven curated projects from src/data/projects.ts into Firestore.
 *
 * Install firebase-admin, save a service account key as service-account.json
 * (never commit it), then run:
 *   npx tsx scripts/migrate-projects.mjs
 *
 * Existing project documents outside this set are not deleted. The old
 * Time Twist entry is unpublished because it is not part of the requested
 * seven-project showcase.
 */

import { readFileSync } from "node:fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";
import { projects } from "../src/data/projects.ts";

const serviceAccount = JSON.parse(
  readFileSync(new URL("../service-account.json", import.meta.url), "utf8"),
);

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const now = Timestamp.now();

for (const project of projects) {
  const ref = db.collection("projects").doc(project.slug);
  const existing = await ref.get();
  await ref.set(
    {
      title: project.title,
      slug: project.slug,
      shortDescription: project.summary,
      description: project.overview,
      overview: project.overview,
      category: project.category,
      tagline: project.tagline,
      technologies: project.technologies,
      goals: project.goals,
      features: project.features,
      highlights: project.highlights,
      visual: project.visual,
      accent: project.accent,
      liveUrl: project.liveUrl ?? "",
      alternateUrls: project.alternateUrls ?? [],
      githubUrl: project.githubUrl ?? "",
      imageUrl: project.coverImage ?? "",
      logoUrl: "",
      featured: project.featured ?? false,
      published: true,
      order: Number(project.index),
      createdAt: existing.exists ? existing.get("createdAt") ?? now : now,
      updatedAt: now,
    },
    { merge: true },
  );
  console.log(`Seeded: ${project.slug} (order ${project.index})`);
}

const timeTwist = db.collection("projects").doc("time-twist");
if ((await timeTwist.get()).exists) {
  await timeTwist.set({ published: false, updatedAt: now }, { merge: true });
  console.log("Unpublished: time-twist (retained as a draft).");
}

console.log("\nMigration complete: seven portfolio projects written to Firestore.");
