import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const hirek = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/hirek' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // sajat = én írtam | forditas = linkből fordítva | gyujtott = automatikus hírgyűjtés | video = videóajánló
    type: z.enum(['sajat', 'forditas', 'gyujtott', 'video']).default('sajat'),
    // Kétlépcsős jóváhagyás – a published és status mezőt a rendszer számolja (scripts/jovahagyas.mjs)
    published: z.boolean().default(false),
    approved: z.boolean().optional(),
    chiefApproved: z.boolean().optional(),
    status: z.string().optional(),
    approvedBy: z.string().optional(),
    chiefApprovedBy: z.string().optional(),
    lastEditedBy: z.string().optional(),
    // belső egyeztetés a szerkesztőségen belül – az oldalon nem jelenik meg
    egyeztetes: z.array(z.object({ uzenet: z.string().nullish(), szerzo: z.string().nullish(), ido: z.string().nullish() })).nullish(),
    // kit érdemes megkeresni a magyar szcénából (belső jegyzet, az oldalon nem jelenik meg)
    megkeresendo: z.string().nullish(),
    megkeresesAllapot: z.string().nullish(),
    jelzes: z.string().nullish(), // 💬 + a megjegyzések száma (a szerkesztőfelület cikklistájához)
    azonnal: z.boolean().default(false),
    focim: z.boolean().default(false), // ⭐ kiemelt főcím a címlapon
    focimKezdete: z.coerce.date().optional(), // mikor kapcsolták be (a rendszer írja; 6 óra után lejár) // fontos hír: nem áll sorba, rögtön megjelenik
    publishedAt: z.preprocess((v) => (v === '' || v === null ? undefined : v), z.coerce.date().optional()),
    author: z.string().optional(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    // A kép forrása / szerzői joga, pl. "Kép: Gémklub sajtóanyag"
    // YouTube-videó linkje: beágyazva jelenik meg a cikk tetején
    youtube: z.string().optional(),
    imageCredit: z.string().optional(),
    // Csak szerkesztőknek: javasolt kép linkje (nem jelenik meg az oldalon)
    imageSuggestion: z.string().optional(),
    jatekok: z.array(z.string()).optional(),
    magyarCimek: z.string().optional(),
    sources: z
      .array(z.object({ name: z.string(), url: z.string() }))
      .default([]),
  }),
});

// Szerkeszthető fix oldalak (Rólunk, Impresszum) – a szerkesztőfelület „Oldalak” menüjéből
const oldalak = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/oldalak' }),
  schema: z.object({ title: z.string(), lede: z.string().optional() }),
});

export const collections = { hirek, oldalak };
