import { esc } from "./results.js";

const SUPER = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "-", "⁽": "(", "⁾": ")", "ˣ": "x", "ᵐ": "m", "ⁿ": "n" };
const SUB = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "₊": "+", "₋": "-", "ₙ": "n" };
const SUPERSCRIPTS = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁽⁾ˣᵐⁿ";
const SUBSCRIPTS = "₀₁₂₃₄₅₆₇₈₉₊₋ₙ";
const MATH_EXPR = /[A-Za-z0-9πΔ∞√∫|()[\]{}.,;:'′⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉₊₋⁺⁻ˣᵐⁿ]+(?:\s*[+−\-×*/=<>≤≥⇔∩∪]\s*[A-Za-z0-9πΔ∞√∫|()[\]{}.,;:'′⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉₊₋⁺⁻ˣᵐⁿ]+)+/g;
let mathQueue = Promise.resolve();
const mathVersions = new WeakMap();

function plainMath(text) {
  return esc(text)
    .replace(new RegExp(`[${SUPERSCRIPTS}]+`, "g"), run => `<sup>${[...run].map(c => SUPER[c]).join("")}</sup>`)
    .replace(new RegExp(`[${SUBSCRIPTS}]+`, "g"), run => `<sub>${[...run].map(c => SUB[c]).join("")}</sub>`)
    .replace(/′/g, "'");
}

function texMath(text) {
  return text
    .replace(new RegExp(`[${SUPERSCRIPTS}]+`, "g"), run => `^{${[...run].map(c => SUPER[c]).join("")}}`)
    .replace(new RegExp(`[${SUBSCRIPTS}]+`, "g"), run => `_{${[...run].map(c => SUB[c]).join("")}}`)
    .replace(/−/g, "-").replace(/×/g, "\\times ")
    .replace(/π/g, "\\pi ").replace(/Δ/g, "\\Delta ")
    .replace(/∞/g, "\\infty ").replace(/≤/g, "\\le ").replace(/≥/g, "\\ge ")
    .replace(/⇔/g, "\\Leftrightarrow ").replace(/∩/g, "\\cap ").replace(/∪/g, "\\cup ")
    .replace(/√([A-Za-z0-9]+)/g, "\\sqrt{$1}")
    .replace(/∫/g, "\\int ")
    .replace(/′/g, "^{\\prime}")
    .replace(/(^|[^\w])(\d+)\s*\/\s*(\d+)(?!\w)/g, "$1\\frac{$2}{$3}");
}

function renderSystem(text, useTex) {
  const match = text.match(/^(.*?\b(?:système|systeme))\s+(.+?)\s+et\s+(.+?)\s+(est|sont)\s*:?\s*$/is);
  if (!match) return null;
  const [, lead, first, second, ending] = match;
  if (useTex) return `<span class="math-content"><span class="math-question"><span>${esc(lead)}</span><span class="math-display">\\[\\begin{cases}${texMath(first)}\\\\${texMath(second)}\\end{cases}\\]</span><span>${esc(ending)} :</span></span>`;
  return `<span class="math-content"><span class="math-question"><span>${esc(lead)}</span><span class="math-system"><span class="math-brace" aria-hidden="true">{</span><span class="math-lines"><span>${plainMath(first)}</span><span>${plainMath(second)}</span></span></span><span>${esc(ending)} :</span></span></span>`;
}

export function formatMathText(value, useTex = Boolean(globalThis.MathJax?.typesetPromise)) {
  const text = String(value);
  const system = renderSystem(text, useTex);
  if (system) return system;
  const matches = [];
  const expression = text.replace(MATH_EXPR, match => {
    const marker = `\u0000${matches.length}\u0000`;
    matches.push(useTex ? `<span class="math-inline">\\(${texMath(match)}\\)</span>` : `<span class="math-inline">${plainMath(match)}</span>`);
    return marker;
  });
  const isolated = expression.replace(new RegExp(`([A-Za-z0-9πΔ∞√∫]+[${SUPERSCRIPTS}${SUBSCRIPTS}′]+)`, "g"), (match, token) => {
    const marker = `\u0000${matches.length}\u0000`;
    matches.push(useTex ? `<span class="math-inline">\\(${texMath(token)}\\)</span>` : `<span class="math-inline">${plainMath(token)}</span>`);
    return marker;
  });
  const escaped = esc(isolated)
    .replace(new RegExp(`[${SUPERSCRIPTS}]+`, "g"), run => `<sup>${[...run].map(c => SUPER[c]).join("")}</sup>`)
    .replace(new RegExp(`[${SUBSCRIPTS}]+`, "g"), run => `<sub>${[...run].map(c => SUB[c]).join("")}</sub>`);
  return `<span class="math-content">${escaped.replace(/\u0000(\d+)\u0000/g, (_, index) => matches[Number(index)])}</span>`;
}

export function typesetMath(element) {
  const mathJax = globalThis.MathJax;
  if (!mathJax?.typesetPromise) return;
  const version = mathVersions.get(element) || 0;
  mathQueue = mathQueue.then(() => {
    if ((mathVersions.get(element) || 0) !== version) return;
    mathJax.typesetClear?.([element]);
    return mathJax.typesetPromise([element]);
  }).catch(error => {
    console.error("Impossible de mettre en forme les expressions mathématiques.", error);
  });
}

export function clearMath(element) {
  mathVersions.set(element, (mathVersions.get(element) || 0) + 1);
  const mathJax = globalThis.MathJax;
  if (!mathJax?.typesetClear) return;
  try {
    mathJax.typesetClear([element]);
  } catch (error) {
    console.error("Impossible de nettoyer les expressions mathématiques.", error);
  }
}
