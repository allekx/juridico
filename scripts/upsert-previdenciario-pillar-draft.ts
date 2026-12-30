/**
 * Cria/atualiza categoria previdenciário + artigo-pilar em RASCUNHO.
 * Nao publica. Requer: CONFIRM=UPSERT_PREVIDENCIARIO_DRAFT
 * Uso: CONFIRM=UPSERT_PREVIDENCIARIO_DRAFT npx tsx scripts/upsert-previdenciario-pillar-draft.ts
 */

import { assertDatabaseEnv } from "./load-env";
import { resolveMigrationDatabaseUrl } from "./db-url-for-migrations";
import { INSS_INDEFERIMENTO_DRAFT } from "../src/content/blog/inss-indeferimento-beneficio-draft";
import { calculateReadingTime } from "../src/lib/slug";

assertDatabaseEnv();
process.env.DATABASE_URL = resolveMigrationDatabaseUrl();
process.env.DIRECT_URL = process.env.DATABASE_URL;

const OFFICE_SLUG = "gurgel-advogados";

async function main() {
  if (process.env.CONFIRM !== "UPSERT_PREVIDENCIARIO_DRAFT") {
    console.error(
      "Abortado. Defina CONFIRM=UPSERT_PREVIDENCIARIO_DRAFT para executar."
    );
    process.exit(1);
  }

  const { PrismaClient } = await import("@prisma/client");
  const prisma = new PrismaClient();
  const draft = INSS_INDEFERIMENTO_DRAFT;

  try {
    const office = await prisma.office.findUnique({
      where: { slug: OFFICE_SLUG },
    });
    if (!office) {
      console.error(`Escritorio ${OFFICE_SLUG} nao encontrado.`);
      process.exit(1);
    }

    const author = await prisma.user.findFirst({
      where: { officeId: office.id, role: { in: ["ADMIN", "LAWYER"] } },
      orderBy: { createdAt: "asc" },
    });
    if (!author) {
      console.error("Nenhum usuario ADMIN/LAWYER para atribuir autoria.");
      process.exit(1);
    }

    const category = await prisma.blogCategory.upsert({
      where: {
        officeId_slug: { officeId: office.id, slug: draft.category.slug },
      },
      update: {
        name: draft.category.name,
        description: draft.category.description,
      },
      create: {
        officeId: office.id,
        name: draft.category.name,
        slug: draft.category.slug,
        description: draft.category.description,
      },
    });

    const tag = await prisma.blogTag.upsert({
      where: {
        officeId_slug: { officeId: office.id, slug: draft.tagSlug },
      },
      update: { name: "Previdência" },
      create: {
        officeId: office.id,
        name: "Previdência",
        slug: draft.tagSlug,
      },
    });

    const existingBySlug = await prisma.blogPost.findUnique({
      where: {
        officeId_slug: { officeId: office.id, slug: draft.slug },
      },
    });

    if (
      existingBySlug &&
      existingBySlug.status === "PUBLISHED" &&
      existingBySlug.publishedAt
    ) {
      console.error(
        `Post ${draft.slug} ja esta PUBLICADO. Atualize manualmente pelo CMS se necessario.`
      );
      process.exit(1);
    }

    const readingTime = calculateReadingTime(draft.content);

    const post = await prisma.blogPost.upsert({
      where: {
        officeId_slug: { officeId: office.id, slug: draft.slug },
      },
      update: {
        title: draft.title,
        excerpt: draft.excerpt,
        content: draft.content,
        metaTitle: draft.metaTitle,
        metaDescription: draft.metaDescription,
        categoryId: category.id,
        status: "DRAFT",
        publishedAt: null,
        readingTime,
        authorId: author.id,
        coverImageUrl: null,
      },
      create: {
        officeId: office.id,
        authorId: author.id,
        categoryId: category.id,
        title: draft.title,
        slug: draft.slug,
        excerpt: draft.excerpt,
        content: draft.content,
        metaTitle: draft.metaTitle,
        metaDescription: draft.metaDescription,
        status: "DRAFT",
        publishedAt: null,
        readingTime,
      },
    });

    await prisma.blogPostTag.deleteMany({ where: { postId: post.id } });
    await prisma.blogPostTag.create({
      data: { postId: post.id, tagId: tag.id },
    });

    console.log("\nRascunho previdenciario sincronizado.\n");
    console.log(`  Post ID: ${post.id}`);
    console.log(`  Slug: ${post.slug}`);
    console.log(`  Status: ${post.status}`);
    console.log(`  Categoria: ${category.name} (${category.slug})`);
    console.log(`  Tag: ${tag.slug}`);
    console.log(`  Autor (usuario CMS): ${author.name}`);
    console.log(
      `\nRevise em: /dashboard/blog/${post.id}/editar\nPublicar somente apos revisao juridica (status PUBLICADO).\n`
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});