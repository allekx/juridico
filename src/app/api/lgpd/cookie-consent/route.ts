import { NextResponse } from "next/server";
import { getPublicOfficeId } from "@/lib/blog/office";
import { recordConsentBundle } from "@/lib/lgpd/consent";
import { getRequestMetadata } from "@/lib/lgpd/request-meta";

export async function POST() {
  try {
    const officeId = await getPublicOfficeId();
    const requestMeta = await getRequestMetadata();

    await recordConsentBundle({
      officeId,
      subjectType: "VISITOR",
      source: "cookie_banner",
      request: requestMeta,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[api/lgpd/cookie-consent]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao registrar consentimento" },
      { status: 500 }
    );
  }
}
