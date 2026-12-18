/* Shared ordinal generation resolver. Policy is supplied by the data manifest. */
export function resolveGeneration(debutDate, policy) {
  const value = String(debutDate || "").trim();
  const match = value.match(/^(19|20)\d{2}(?:-\d{2}(?:-\d{2})?)?$/);
  if (!match) return { number: null, status: "unverified", label: "待核实", precision: null };
  const year = Number(value.slice(0, 4));
  const precision = value.length === 4 ? "year" : (value.length === 7 ? "month" : "day");
  const matches = (policy?.generations || []).filter(g => year >= Number(g.start.slice(0, 4)) && (!g.end || year <= Number(g.end.slice(0, 4))));
  if (matches.length !== 1) return { number: null, status: "review_required", label: "待核验", precision };
  const g = matches[0];
  return { number: g.number, status: "assigned", label: g.label_zh || ("第" + g.number + "代"), label_en: g.label_en || (g.number + "th Gen"), precision, confidence: precision === "year" ? "medium" : "high", policy_id: policy.policy_id };
}
export function generationLabel(number, policy) {
  const g = (policy?.generations || []).find(x => x.number === number);
  return g ? (g.label_zh || ("第" + number + "代")) : (Number.isInteger(number) && number > 0 ? ("第" + number + "代") : "代际待核实");
}
