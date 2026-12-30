/**
 * Inventário do blog (sem expor conteúdo integral nem dados pessoais).
 * Uso: npx tsx scripts/blog-audit.ts
 */

import { assertDatabaseEnv } from "./load-env";
import { resolveMigrationDatabaseUrl } from "./db-url-for-migrations";

assertDatabaseEnv();
process.env.DATABASE_URL = resolveMigrationDatabaseUrl();
process.env.DIRECT_URL = process.env.DATABASE_URL;

const OFFICE_SLUG = "gurgel-advogados";

async function main() {
  const { PrismaClient } = await import("@prisma/client");
  const prisma = new PrismaClient();

  try {
    const office = await prisma.office.findUnique({
      where: { slug: OFFICE_SLUG },
    });
    if (!office) {
      console.error(`Escritorio ${OFFICE_SLUG} nao encontrado.`);
      process.exit(1);
    }

    const categories = await prisma.blogCategory.findMany({
      where: { officeId: office.id },
      orderBy: { name: "asc" },
      select: { id: true, name: true, slug: true, _count: { select: { posts: true } } },
    });

    const tags = await prisma.blogTag.findMany({
      where: { officeId: office.id },
      orderBy: { slug: "asc" },
      select: { id: true, name: true, slug: true, _count: { select: { posts: true } } },
    });

    const posts = await prisma.blogPost.findMany({
      where: { officeId: office.id, deletedAt: null },
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        status: true,
        publishedAt: true,
        updatedAt: true,
        excerpt: true,
        category: { select: { name: true, slug: true } },
        tags: { select: { tag: { select: { slug: true } } } },
        author: { select: { name: true } },
      },
    });

    const prevKeywords = /previd|inss|aposent|bpc|loas|benefício|beneficio/i;
    const prevPosts = posts.filter(
      (p) =>
        prevKeywords.test(p.title) ||
        prevKeywords.test(p.slug) ||
        prevKeywords.test(p.excerpt ?? "") ||
        p.tags.some((t) => t.tag.slug === "previdencia") ||
        p.category?.slug === "previdenciario"
    );

    const duplicateIntent = posts.filter((p) =>
      /inss.*neg|negad|indefer/i.test(p.title + p.slug)
    );

    console.log("\n=== Blog audit ===\n");
    console.log(`Office: ${office.name} (${office.slug})`);
    console.log(`Posts total (nao excluidos): ${posts.length}`);
    console.log(
      `Por status: ${JSON.stringify(
        posts.reduce(
          (acc, p) => {
            acc[p.status] = (acc[p.status] ?? 0) + 1;
            return acc;
          },
          {} as Record<string, number>
        )
      )}`
    );

    console.log("\n--- Categorias ---");
    for (const c of categories) {
      console.log(`  ${c.slug} | ${c.name} | posts: ${c._count.posts}`);
    }

    console.log("\n--- Tags ---");
    for (const t of tags) {
      console.log(`  ${t.slug} | ${t.name} | posts: ${t._count.posts}`);
    }

    console.log("\n--- Posts (resumo) ---");
    for (const p of posts) {
      console.log(
        `  [${p.status}] ${p.slug} | ${p.title.slice(0, 60)} | cat: ${p.category?.slug ?? "-"} | tags: ${p.tags.map((x) => x.tag.slug).join(",") || "-"}`
      );
    }

    console.log("\n--- Relacionados a previdenciario/INSS ---");
    if (prevPosts.length === 0) {
      console.log("  (nenhum)");
    } else {
      for (const p of prevPosts) {
        console.log(`  [${p.status}] ${p.slug}`);
      }
    }

    console.log("\n--- Possivel duplicidade 'INSS nega / indeferimento' ---");
    if (duplicateIntent.length === 0) {
      console.log("  (nenhum)");
    } else {
      for (const p of duplicateIntent) {
        console.log(`  [${p.status}] ${p.slug} | ${p.title}`);
      }
    }

    console.log("");
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});