/**
 * Chama POST /api/internal/revalidate-crm (CRM + financeiro) apos scripts de limpeza.
 */
export async function pingAppRevalidate(): Promise<void> {
  const secret = process.env.REVALIDATE_SECRET;
  const base =
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");

  if (!secret || !base || base.includes("[SENSITIVE]")) {
    console.log(
      "Dica: apos deploy, faca hard refresh no painel ou configure REVALIDATE_SECRET + URL para limpar cache."
    );
    return;
  }

  try {
    const res = await fetch(`${base}/api/internal/revalidate-crm`, {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}` },
    });
    if (res.ok) {
      console.log("Cache do CRM e financeiro invalidado na aplicacao.");
    } else {
      console.warn("Nao foi possivel invalidar cache da aplicacao:", res.status);
    }
  } catch {
    console.warn("Falha ao chamar revalidate-crm (app pode estar offline).");
  }
}