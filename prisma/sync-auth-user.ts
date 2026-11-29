/**
 * Vincula um usuário do Supabase Auth ao banco Prisma (tabela users).
 *
 * Uso:
 *   npm run db:sync-user -- email@exemplo.com ADMIN
 *   npm run db:sync-user -- email@exemplo.com LAWYER "Nome Completo"
 */
import { PrismaClient, type UserRole } from "@prisma/client";
import { createClient } from "@supabase/supabase-js";

const prisma = new PrismaClient();

const VALID_ROLES: UserRole[] = [
  "ADMIN",
  "LAWYER",
  "ASSISTANT",
  "FINANCIAL",
  "CLIENT",
];

const OFFICE_SLUG = process.env.DEFAULT_OFFICE_SLUG ?? "gurgel-advogados";

function isValidRole(role: string): role is UserRole {
  return VALID_ROLES.includes(role as UserRole);
}

async function findSupabaseUserByEmail(
  supabase: ReturnType<typeof createClient>,
  email: string
) {
  const normalized = email.trim().toLowerCase();
  let page = 1;
  const perPage = 200;

  while (page <= 10) {
    const { data, error } = await supabase.auth.admin.listUsers({
      page,
      perPage,
    });

    if (error) throw new Error(`Supabase: ${error.message}`);

    const match = data.users.find(
      (user) => user.email?.toLowerCase() === normalized
    );
    if (match) return match;

    if (data.users.length < perPage) break;
    page += 1;
  }

  return null;
}

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  const roleArg = process.argv[3]?.trim().toUpperCase() ?? "ADMIN";
  const nameArg = process.argv.slice(4).join(" ").trim();

  if (!email) {
    console.error(
      "Uso: npm run db:sync-user -- email@exemplo.com [ADMIN|LAWYER|...] [Nome]"
    );
    process.exit(1);
  }

  if (!isValidRole(roleArg)) {
    console.error(`Role inválida: ${roleArg}. Use: ${VALID_ROLES.join(", ")}`);
    process.exit(1);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    console.error(
      "Configure NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env"
    );
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const authUser = await findSupabaseUserByEmail(supabase, email);

  if (!authUser) {
    console.error(`Usuário não encontrado no Supabase Auth: ${email}`);
    console.error("Crie o usuário no painel Supabase (Authentication) e rode de novo.");
    process.exit(1);
  }

  const office = await prisma.office.upsert({
    where: { slug: OFFICE_SLUG },
    update: {
      name: "Gurgel Advogados",
      email: "contato@gurgeladvogados.com",
      phone: "(92) 98454-0588",
      address:
        "R. Cássio Dantas, 12 - Petrópolis, Manaus/AM, 69067-369, Brasil",
      city: "Manaus",
      state: "AM",
      zipCode: "69067-369",
    },
    create: {
      name: "Gurgel Advogados",
      slug: OFFICE_SLUG,
      email: "contato@gurgeladvogados.com",
      phone: "(92) 98454-0588",
      address:
        "R. Cássio Dantas, 12 - Petrópolis, Manaus/AM, 69067-369, Brasil",
      city: "Manaus",
      state: "AM",
      zipCode: "69067-369",
    },
  });

  const displayName =
    nameArg ||
    (authUser.user_metadata?.name as string | undefined)?.trim() ||
    email.split("@")[0] ||
    "Usuário";

  const dbUser = await prisma.user.upsert({
    where: { id: authUser.id },
    update: {
      email,
      name: displayName,
      role: roleArg,
      officeId: office.id,
      isActive: true,
      deletedAt: null,
    },
    create: {
      id: authUser.id,
      email,
      name: displayName,
      role: roleArg,
      officeId: office.id,
      isActive: true,
    },
  });

  await supabase.auth.admin.updateUserById(authUser.id, {
    app_metadata: { role: roleArg, office_id: office.id },
    user_metadata: { name: displayName },
  });

  console.log("Usuário sincronizado com sucesso:");
  console.log({
    id: dbUser.id,
    email: dbUser.email,
    name: dbUser.name,
    role: dbUser.role,
    office: office.slug,
  });
  console.log("\nAgora faça login em /login com este e-mail e a senha do Supabase.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
