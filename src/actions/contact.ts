"use server";

import { revalidatePath } from "next/cache";
import { getPublicOfficeId } from "@/lib/blog/office";
import { recordConsentBundle } from "@/lib/lgpd/consent";
import { getRequestMetadata } from "@/lib/lgpd/request-meta";
import { notifyNewLead } from "@/lib/notifications/service";
import { prisma } from "@/lib/prisma/client";
import { contactSchema } from "@/schemas/contact";
import type { ActionResult } from "@/types/auth";

export async function contactAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  if (formData.get("consent") !== "on") {
    return {
      success: false,
      error: "É necessário aceitar a Política de Privacidade e os Termos de Uso",
    };
  }

  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    area: formData.get("area"),
    message: formData.get("message"),
  };

  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.errors[0]?.message ?? "Dados inválidos",
    };
  }

  try {
    const officeId = await getPublicOfficeId();
    const requestMeta = await getRequestMetadata();
    const marketingGranted = formData.get("marketing") === "on";

    const lead = await prisma.lead.create({
      data: {
        officeId,
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        source: "WEBSITE",
        status: "NEW",
        interestArea: parsed.data.area,
        notes: parsed.data.message,
      },
    });

    try {
      await Promise.all([
        recordConsentBundle({
          officeId,
          subjectType: "LEAD",
          subjectId: lead.id,
          subjectEmail: parsed.data.email,
          subjectName: parsed.data.name,
          source: "contact_form",
          includeMarketing: true,
          marketingGranted,
          request: requestMeta,
          metadata: { area: parsed.data.area },
        }),
        notifyNewLead(officeId, {
          id: lead.id,
          name: lead.name,
          source: lead.source,
          interestArea: lead.interestArea,
          assignedToId: lead.assignedToId,
        }),
      ]);
    } catch (postCreateError) {
      console.error("[contact] pós-criação:", postCreateError);
    }

    revalidatePath("/dashboard/crm");
    revalidatePath("/dashboard/crm/leads");
    revalidatePath("/dashboard/crm/kanban");

    return { success: true };
  } catch (error) {
    console.error("contactAction:", error);
    return { success: false, error: "Erro ao enviar mensagem" };
  }
}
