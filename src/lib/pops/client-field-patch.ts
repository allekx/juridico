import type { PopAnswersMap } from "@/types/pop-flow";

export type PopClientFieldSource = {
  name: string;
  cpfCnpj: string | null;
  email: string | null;
  phone: string | null;
  city?: string | null;
  state?: string | null;
};

export function formatPopClientCity(client: Pick<PopClientFieldSource, "city" | "state">) {
  const parts = [client.city, client.state].filter(Boolean);
  return parts.length > 0 ? parts.join("/") : "";
}

export function clientRecordToAnswerPatch(client: PopClientFieldSource): PopAnswersMap {
  return {
    client_nome: client.name,
    client_cpf: client.cpfCnpj ?? "",
    client_email: client.email ?? "",
    client_telefone: client.phone ?? "",
    client_cidade: formatPopClientCity(client),
  };
}