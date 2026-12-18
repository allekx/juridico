import { VALIDATION_DISCLAIMER, baseMeta } from "@/constants/pops/content/content-meta";
import { area, txt, yn } from "@/constants/pops/content/field-helpers";
import type { PopProcedureSeed } from "@/types/pop-content";

function famBase(
  objective: string,
  main: PopProcedureSeed["mainQuestions"],
  checklist: PopProcedureSeed["checklist"],
  conditional: PopProcedureSeed["conditionalQuestions"] = []
): PopProcedureSeed {
  return {
    meta: baseMeta(),
    objective,
    relevantInfo: VALIDATION_DISCLAIMER,
    attentionPoints: [
      "Mapear filhos, convivencia e situacao patrimonial sem presumir acordo entre as partes.",
      "Mediacao ou acordo extrajudicial so deve ser registrado se de fato existir.",
      "Nao estimar valor de alimentos ou partilha sem calculo dedicado apos analise.",
    ],
    mainQuestions: main,
    complementQuestions: [
      area("filhos_menores", "Filhos menores ou dependentes envolvidos", { required: true }),
      area("situacao_atual", "Situacao convivencial e moradia atual", { required: true }),
      yn("ha_acordo_escrito", "Existe acordo escrito ou verbal entre as partes?", { required: true }),
    ],
    conditionalQuestions: [
      area("detalhe_acordo", "Conteudo do acordo relatado", {
        showWhen: { field: "ha_acordo_escrito", op: "eq", value: "sim" },
      }),
      ...conditional,
    ],
    checklist,
  };
}

const SEEDS: Record<string, PopProcedureSeed> = {
  "divorcio-consensual": famBase(
    "Organizar acordo de divorcio, filhos e partilha relatados para vias consensuais.",
    [
      area("acordo_divorcio", "Pontos ja acordados (guarda, visitas, bens)", { required: true }),
      yn("casamento_registrado", "Ha certidao de casamento disponivel?", { required: true }),
    ],
    [
      { catalogKey: "certidao_casamento", label: "Certidao de casamento", tier: "essential" },
      { catalogKey: "docs_bens", label: "Documentos de bens a partilhar", tier: "contextual" },
    ]
  ),
  "divorcio-litigioso": famBase(
    "Mapear conflitos, pedidos e patrimonio para divorcio litigioso.",
    [
      area("conflitos", "Principais conflitos entre as partes", { required: true }),
      area("pedidos_cliente", "O que o cliente pretende obter", { required: true }),
      area("bens_disputa", "Bens ou dividas em disputa"),
    ],
    [
      { catalogKey: "certidao_casamento", label: "Certidao de casamento", tier: "essential" },
      { catalogKey: "comprovantes_bens", label: "Comprovantes de bens e dividas", tier: "recommended" },
    ]
  ),
  "guarda-filhos": famBase(
    "Levantar rotina das criancas, cuidadores e riscos para discussao de guarda.",
    [
      area("rotina_filhos", "Rotina atual das criancas", { required: true }),
      area("cuidador_principal", "Quem exerce os cuidados no dia a dia", { required: true }),
      yn("risco_crianca", "Ha relato de risco ou violencia?", { required: true }),
    ],
    [
      { catalogKey: "certidao_nascimento_filhos", label: "Certidoes de nascimento dos filhos", tier: "essential" },
    ],
    [
      area("detalhe_risco", "Descricao do risco relatado", {
        showWhen: { field: "risco_crianca", op: "eq", value: "sim" },
      }),
    ]
  ),
  "regulamentacao-convivencia": famBase(
    "Registrar calendario desejado e feriados para regulamentacao de convivencia.",
    [
      area("calendario_desejado", "Dias e horarios de convivencia pretendidos", { required: true }),
      area("ferias_festivos", "Feriados e ferias escolares", { required: true }),
    ],
    [
      { catalogKey: "certidao_filhos", label: "Certidao de nascimento dos filhos", tier: "essential" },
    ]
  ),
  "pensao-alimenticia": famBase(
    "Coletar necessidades do alimentando e capacidade financeira relatada.",
    [
      area("necessidades_filho", "Necessidades da crianca ou dependente", { required: true }),
      area("renda_alimentante", "Renda e fontes do alimentante (relato)", { required: true }),
      yn("acordo_valor", "Ha valor ja combinado?", { required: true }),
    ],
    [
      { catalogKey: "comprovante_renda", label: "Comprovantes de renda das partes", tier: "recommended" },
      { catalogKey: "despesas_filho", label: "Comprovantes de despesas do dependente", tier: "contextual" },
    ],
    [
      txt("valor_combinado", "Valor combinado (relato)", {
        showWhen: { field: "acordo_valor", op: "eq", value: "sim" },
      }),
    ]
  ),
  "revisao-pensao-alimenticia": famBase(
    "Identificar mudanca de necessidade ou capacidade para revisao de alimentos.",
    [
      area("motivo_revisao_alimentos", "Por que a pensao deve ser revisada (relato)", { required: true }),
      area("situacao_atual_pensao", "Valor atual e forma de pagamento", { required: true }),
    ],
    [
      { catalogKey: "sentenca_acordo_alimentos", label: "Sentenca ou acordo anterior", tier: "essential" },
      { catalogKey: "comprovantes_atualizados", label: "Comprovantes de renda atuais", tier: "recommended" },
    ]
  ),
  "exoneracao-alimentos": famBase(
    "Verificar independencia financeira ou mudanca que motive exoneracao.",
    [
      area("motivo_exoneracao", "Motivo da exoneracao (maioridade, emancipacao, etc.)", { required: true }),
      yn("dependente_autonomo", "Dependente exerce atividade remunerada?", { required: true }),
    ],
    [{ catalogKey: "sentenca_alimentos", label: "Sentenca ou acordo de alimentos", tier: "essential" }]
  ),
  "reconhecimento-uniao-estavel": famBase(
    "Mapear convivencia publica e objetivos para reconhecimento de uniao estavel.",
    [
      area("inicio_convivencia", "Inicio e caracteristicas da convivencia", { required: true }),
      area("prova_convivencia", "Provas que o casal menciona (contas, fotos, testemunhas)"),
    ],
    [
      { catalogKey: "contas_conjuntas", label: "Contas ou contratos em nome do casal", tier: "contextual" },
      { catalogKey: "documentos_identidade", label: "Documentos das partes", tier: "essential" },
    ]
  ),
  "dissolucao-uniao-estavel": famBase(
    "Organizar filhos, bens e acordos para dissolucao de uniao estavel.",
    [
      area("patrimonio_uniao", "Bens adquiridos na constancia da uniao (relato)", { required: true }),
      area("filhos_uniao", "Filhos comuns e situacao atual"),
    ],
    [
      { catalogKey: "docs_bens_uniao", label: "Documentos de bens comuns", tier: "recommended" },
    ]
  ),
  "investigacao-paternidade": famBase(
    "Coletar historico de relacao, registros e expectativa quanto ao reconhecimento.",
    [
      area("historico_relacao", "Historico de relacao com a genitora", { required: true }),
      yn("registro_nascimento", "Ha registro de nascimento do filho?", { required: true }),
      yn("deseja_dna", "Cliente menciona interesse em exame de DNA?", { required: true }),
    ],
    [
      { catalogKey: "certidao_nascimento", label: "Certidao de nascimento da crianca", tier: "essential" },
      { catalogKey: "documentos_genitores", label: "Documentos das partes", tier: "recommended" },
    ]
  ),
  "inventario-partilha": famBase(
    "Levantar herdeiros, bens e dividas para planejar inventario e partilha.",
    [
      txt("data_obito_inventario", "Data do obito", { required: true }),
      area("herdeiros", "Herdeiros conhecidos e parentesco", { required: true }),
      area("bens_dividas", "Bens e dividas do espolio (relato)", { required: true }),
    ],
    [
      { catalogKey: "certidao_obito", label: "Certidao de obito", tier: "essential" },
      { catalogKey: "docs_imoveis", label: "Matriculas e documentos de bens", tier: "contextual" },
    ]
  ),
  "alvara-judicial": famBase(
    "Identificar ato que exige autorizacao judicial e documentos disponiveis.",
    [
      area("ato_pretendido", "Qual ato precisa de alvara (relato)", { required: true }),
      yn("tutela_interditado", "Envolve menor, incapaz ou espolio?", { required: true }),
      area("urgencia_alvara", "Motivo da urgencia ou necessidade"),
    ],
    [
      { catalogKey: "docs_registro_bem", label: "Documentos do bem ou ato", tier: "essential" },
      { catalogKey: "representacao_legal", label: "Documentos de representacao (curatela, tutela)", tier: "contextual" },
    ]
  ),
};

export function getFamiliaSeed(slug: string): PopProcedureSeed | undefined {
  return SEEDS[slug];
}