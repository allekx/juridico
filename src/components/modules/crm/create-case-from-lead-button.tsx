"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Briefcase, Loader2 } from "lucide-react";
import { sendLeadToLegalKanbanAction } from "@/actions/crm/leads";
import { CaseProtocolPanel } from "@/components/modules/crm/case-protocol-panel";
import { Button } from "@/components/ui/button";

interface CreateCaseFromLeadButtonProps {
  leadId: string;
  legalCaseId?: string | null;
  legalCaseProtocol?: string | null;
  clientDocument?: string | null;
}

export function CreateCaseFromLeadButton({
  leadId,
  legalCaseId,
  legalCaseProtocol,
  clientDocument,
}: CreateCaseFromLeadButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [freshProtocol, setFreshProtocol] = useState<string | null>(null);

  const protocol = legalCaseProtocol ?? freshProtocol;

  if (legalCaseId) {
    return (
      <div className="space-y-3">
        {protocol ? (
          <CaseProtocolPanel
            protocol={protocol}
            clientDocument={clientDocument}
          />
        ) : null}
        <Button type="button" variant="default" asChild>
          <Link href="/dashboard/kanban">
            <Briefcase className="h-4 w-4" />
            Ver caso no Kanban
          </Link>
        </Button>
      </div>
    );
  }

  function handleClick() {
    startTransition(async () => {
      const result = await sendLeadToLegalKanbanAction(leadId);
      if (result.success && result.data?.caseNumber) {
        setFreshProtocol(result.data.caseNumber);
        router.refresh();
      }
    });
  }

  return (
    <div className="space-y-3">
      {freshProtocol ? (
        <CaseProtocolPanel
          protocol={freshProtocol}
          clientDocument={clientDocument}
        />
      ) : null}
      <Button
        type="button"
        variant="default"
        onClick={handleClick}
        disabled={isPending}
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Briefcase className="h-4 w-4" />
        )}
        Criar caso no Kanban
      </Button>
    </div>
  );
}
