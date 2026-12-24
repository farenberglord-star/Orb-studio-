// Две слепые зоны из чатов Gemini (24.12.2026), правилами по словам, без ИИ, для audit_draft:
// 1) «цена прерывания» и «режим за рулём»: слушатель в дороге — одна главная мысль, одно число, без списков и длинного текста;
// 2) «повторная игра»: с человеком, с которым работать и дальше, жёсткий ультимативный тон сжигает доверие — суть оставить, тон смягчить.
// Только подсказки: риск audit_draft они не меняют.
export const MOVE_MAX_WORDS = 40, MOVE_MAX_NUMBERS = 2;
const HARSH = /(?<![\p{L}])(unacceptable|immediately|last warning|final warning|or else|you failed|your fault|demand that|i insist|unverzüglich|inakzeptabel|letzte warnung|sofort|ihre schuld|ich fordere|ich bestehe|недопустимо|немедленно|последнее предупреждение|иначе|по вашей вине|требую|настаиваю)(?![\p{L}])/giu;
export function draftSetting(raw, opts = {}) {
  const text = String(raw || ""), out = {};
  if (opts.listener === "on_the_move") {
    const words = (text.match(/[\p{L}\p{N}]+/gu) || []).length, nums = (text.match(/\d+(?:[.,]\d+)?/g) || []).length, list = /^\s*(?:[-*•]|\d+[.)])\s+/m.test(text);
    const flags = [words > MOVE_MAX_WORDS && "too_long", nums > MOVE_MAX_NUMBERS && "too_many_numbers", list && "list_or_bullets"].filter(Boolean);
    out.on_the_move = { words, numbers: nums, flags, ok: !flags.length,
      fix: flags.length ? `For a listener driving or walking: one main point, at most ${MOVE_MAX_NUMBERS} numbers, under ${MOVE_MAX_WORDS} words, no list; offer details for later.` : null,
      urgency_rule: "Interrupt now only for something that cannot wait; otherwise hold it until the listener stops, or put it in a digest." };
  }
  if (opts.relationship === "ongoing") {
    const hits = [...new Set((text.match(HARSH) || []).map((x) => x.toLowerCase()))];
    out.ongoing_relationship = { harsh_words: hits, ok: !hits.length,
      fix: hits.length ? "You will deal with this person again: keep the firm point (what, by when) but drop ultimatum words; a won exchange that burns trust costs more later." : null };
  }
  return Object.keys(out).length ? out : null;
}
