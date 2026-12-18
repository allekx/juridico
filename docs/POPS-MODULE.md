# Modulo Central de POPs

Documentacao tecnica e auditoria (Prompts 1-7).

## Permissoes

| Permissao | Uso |
|-----------|-----|
| `pops:read` | Hub, areas, atendimento, relatorio, historico na pasta do cliente |
| `pops:write` | Iniciar atendimento, salvar respostas, checklist, vincular cliente |
| `pops:edit_content` | Administracao (`/dashboard/pops/admin`) — ADMIN e LAWYER |

FINANCIAL e CLIENT nao possuem acesso POP.

## Isolamento multi-escritorio

Todas as queries Prisma filtram `officeId` do usuario autenticado. Clientes vinculados sao validados com `client.officeId === user.officeId`.

## Supabase / RLS

O modulo POP persiste dados via Prisma (PostgreSQL). Nao ha tabelas POP expostas ao cliente Supabase diretamente.  
Documentos anexos usam a **pasta digital** existente (`documentos`), com controles e storage ja do sistema.  
Se o projeto habilitar RLS nativo no Postgres para outras tabelas, inclua politicas equivalentes por `office_id` nas tabelas `pop_*`.

## Auditoria

Eventos registrados em `audit_logs` (sem CPF/respostas em metadata):

- Inicio e conclusao de atendimento
- Vinculo de cliente
- Cadastro de procedimento, publicacao de versao, arquivamento

Ver `src/lib/pops/audit.ts`.

## Versionamento

`PopAttendance.popVersionId` fixa o roteiro na abertura. Edicoes e publicacoes nao alteram atendimentos em curso ou concluidos.

## Upload de arquivos em campos FILE

Campos `FILE` no wizard direcionam para a pasta digital do cliente (nao ha upload binario dentro da sessao POP). Referencias textuais sao salvas em `pop_answers`.

## Revisao juridica

Roteiros seed sao modelos com `reviewStatus: NEEDS_VALIDATION`. Validar conteudo antes de publicar versao em producao.

## Comandos

```bash
npm run db:push
npm run db:seed:pops   # primeiro escritorio
npm run test:pops      # testes de logica e permissoes
```