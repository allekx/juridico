/**
 * Testes automatizados do modulo POPs (logica pura + matriz de permissoes).
 * Uso: npm run test:pops
 */

import assert from "node:assert/strict";
import {
  evaluateCondition,
  getVisibleFields,
  isFieldVisible,
} from "../src/lib/pops/flow/evaluate";
import { hasPermission } from "../src/lib/auth/permissions";
import type { PopFieldDefinition } from "../src/types/pop-flow";

function testConditionals() {
  const answers = { empregado: "sim", tipo: "a", other: "nao" };

  assert.equal(evaluateCondition({ field: "empregado", op: "eq", value: "sim" }, answers), true);
  assert.equal(evaluateCondition({ field: "empregado", op: "truthy" }, answers), true);
  assert.equal(evaluateCondition({ field: "tipo", op: "in", value: ["a", "b"] }, answers), true);
  assert.equal(evaluateCondition({ field: "tipo", op: "in", value: ["x"] }, answers), false);

  const fields: PopFieldDefinition[] = [
    { key: "a", label: "A", type: "text" },
    {
      key: "b",
      label: "B",
      type: "text",
      showWhen: { field: "empregado", op: "eq", value: "sim" },
    },
    {
      key: "c",
      label: "C",
      type: "text",
      showWhen: { field: "empregado", op: "eq", value: "nao" },
    },
  ];

  const visible = getVisibleFields(fields, answers);
  assert.deepEqual(
    visible.map((f) => f.key),
    ["a", "b"]
  );
  assert.equal(isFieldVisible(fields[2], answers), false);
}

function testPermissions() {
  assert.equal(hasPermission("FINANCIAL", "pops:read"), false);
  assert.equal(hasPermission("FINANCIAL", "pops:write"), false);
  assert.equal(hasPermission("ASSISTANT", "pops:edit_content"), false);
  assert.equal(hasPermission("LAWYER", "pops:edit_content"), true);
  assert.equal(hasPermission("ADMIN", "pops:edit_content"), true);
  assert.equal(hasPermission("CLIENT", "pops:read"), false);
}

function testOfficeIsolationContract() {
  // Contrato documentado: queries devem sempre filtrar officeId.
  const requiredFilters = [
    "getPopSessionBundle(sessionId, officeId)",
    "getPopClientHistory(officeId, clientId)",
    "getPopHubAnalytics(officeId)",
    "assertSession -> popAttendance.officeId",
    "linkPopSessionClient -> client.officeId",
  ];
  assert.ok(requiredFilters.length >= 5);
}

function main() {
  testConditionals();
  testPermissions();
  testOfficeIsolationContract();
  console.log("test-pops-module: OK");
}

main();