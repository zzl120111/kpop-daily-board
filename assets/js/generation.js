/* Policy-driven ordinal generation resolver. The policy is injected from the data manifest. */
export function resolveGeneration(debutDate, policy) {
  if (!debutDate || !/^\\d{4}-\\d{2}-\\d{2}$/.test(debutDate)) return { number: null, status: "unverified", label: "待核实" };
  const matches = (policy?.generations || []).filter(g => debutDate >= g.start && (!g.end || debutDate <= g.end));
  if (matches.length !== 1) return { number: null, status: "review_required", label: "待核验" };
  const g = matches[0];
  return { number: g.number, status: "assigned", label: g.label_zh || ("第" + g.number + "代"), label_en: g.label_en || (g.number + "th Gen"), policy_id: policy.policy_id };
}
export function generationLabel(number, policy) {
  const g = (policy?.generations || []).find(x => x.number === number);
  return g ? (g.label_zh || ("第" + number + "代")) : (Number.isInteger(number) && number > 0 ? ("第" + number + "代") : "代际待核实");
}
