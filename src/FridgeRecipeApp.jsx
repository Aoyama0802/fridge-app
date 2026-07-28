import { useState, useEffect, useMemo, useRef } from "react";
import {
  Plus,
  X,
  Link as LinkIcon,
  Trash2,
  ChefHat,
  Refrigerator,
  BookMarked,
  Tag,
  Minus,
} from "lucide-react";

const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap');

.fr-app {
  --bg: #1C2321;
  --panel: #262F2B;
  --panel-2: #2E3833;
  --light: #EAF6EE;
  --muted: #94A499;
  --fresh: #6FA25C;
  --fresh-dim: #3D5533;
  --warn: #D9A441;
  --warn-dim: #6B5227;
  --rust: #C0603B;
  --rust-dim: #5A3324;
  --hairline: #3A4540;
  font-family: -apple-system, "Hiragino Sans", "Yu Gothic", "Noto Sans JP", sans-serif;
  background: var(--bg);
  color: var(--light);
  min-height: 100vh;
  max-width: 480px;
  margin: 0 auto;
  position: relative;
  padding-bottom: 84px;
  box-sizing: border-box;
}
.fr-app * { box-sizing: border-box; }
.fr-mono { font-family: "Space Grotesk", sans-serif; }

.fr-header {
  padding: max(28px, env(safe-area-inset-top)) 20px 18px;
  border-bottom: 1px solid var(--hairline);
}
.fr-eyebrow {
  font-family: "Space Grotesk", sans-serif;
  font-size: 11px;
  letter-spacing: 0.18em;
  color: var(--fresh);
  font-weight: 600;
  text-transform: uppercase;
}
.fr-title {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-top: 6px;
}

.fr-body { padding: 18px 16px 8px; }

.fr-card {
  background: var(--panel);
  border: 1px solid var(--hairline);
  border-radius: 10px;
  padding: 20px 14px 12px;
  margin-bottom: 12px;
  position: relative;
  cursor: pointer;
}
.fr-card:active { background: var(--panel-2); }

.fr-card-row { display: flex; gap: 12px; align-items: flex-start; }
.fr-card-left { flex: 1; min-width: 0; }
.fr-card-photo {
  width: 76px;
  height: 76px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--panel-2);
  border: 1px solid var(--hairline);
}
.fr-card-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

.fr-tag {
  position: absolute;
  top: -10px;
  left: 14px;
  border-radius: 6px;
  padding: 4px 10px 4px 8px;
  font-size: 12px;
  font-weight: 700;
  font-family: "Space Grotesk", sans-serif;
  display: flex;
  align-items: center;
  gap: 4px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.35);
}
.fr-tag::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(0,0,0,0.35);
  display: inline-block;
}
.fr-tag-fresh { background: var(--fresh); color: #10230C; }
.fr-tag-warn { background: var(--warn); color: #2B1F05; }
.fr-tag-rust { background: var(--rust-dim); color: var(--rust); border: 1px solid var(--rust); }

.fr-genre-chip {
  display: inline-block;
  font-family: "Space Grotesk", sans-serif;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--muted);
  border: 1px solid var(--hairline);
  border-radius: 999px;
  padding: 2px 8px;
  margin-bottom: 4px;
}

.fr-recipe-title { font-size: 15px; font-weight: 700; margin: 4px 0 4px; }
.fr-recipe-memo { font-size: 13px; color: var(--muted); line-height: 1.5; margin-bottom: 8px; }
.fr-recipe-link {
  font-size: 12px;
  color: var(--fresh);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  word-break: break-all;
}

.fr-servings-row { display: flex; align-items: center; gap: 10px; margin: 8px 0; }
.fr-stepper-btn {
  background: var(--panel-2);
  color: var(--light);
  border: 1px solid var(--hairline);
  border-radius: 6px;
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}
.fr-stepper-btn:active { background: var(--fresh-dim); }
.fr-servings-label {
  font-size: 12.5px;
  color: var(--light);
  font-family: "Space Grotesk", sans-serif;
  font-weight: 600;
  min-width: 56px;
  text-align: center;
}

.fr-ing-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.fr-ing-chip {
  font-size: 11.5px;
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid var(--hairline);
  color: var(--muted);
}
.fr-ing-chip.have { border-color: var(--fresh-dim); color: var(--fresh); background: rgba(111,162,92,0.08); }
.fr-ing-chip.miss { border-color: var(--rust-dim); color: var(--rust); background: rgba(192,96,59,0.08); }

.fr-del-btn {
  position: absolute;
  bottom: 10px;
  right: 12px;
  background: none;
  border: none;
  color: var(--muted);
  cursor: pointer;
  padding: 4px;
  font-size: 15px;
}
.fr-del-btn:hover { color: var(--rust); }

.fr-cook-btn {
  position: absolute;
  bottom: 10px;
  right: 74px;
  background: none;
  border: none;
  color: var(--fresh);
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
}

.fr-section-label {
  font-family: "Space Grotesk", sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 18px 0 10px 2px;
}

.fr-empty {
  text-align: center;
  padding: 40px 20px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.7;
}

.fr-form {
  background: var(--panel);
  border: 1px solid var(--hairline);
  border-radius: 10px;
  padding: 14px;
  margin-bottom: 16px;
}
.fr-form-tabs {
  display: flex;
  gap: 6px;
  margin-bottom: 14px;
  background: var(--panel-2);
  border-radius: 8px;
  padding: 3px;
}
.fr-form-tab {
  flex: 1;
  border: none;
  background: transparent;
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 600;
  padding: 8px 6px;
  border-radius: 6px;
  cursor: pointer;
  font-family: inherit;
}
.fr-form-tab.active {
  background: var(--fresh);
  color: #10230c;
}
.fr-paste-hint {
  font-size: 12.5px;
  color: var(--muted);
  line-height: 1.7;
  margin-bottom: 10px;
}
.fr-paste-hint ol { margin: 6px 0 0; padding-left: 18px; }
.fr-paste-hint li { margin-bottom: 3px; }
.fr-paste-notice {
  font-size: 12.5px;
  color: var(--rust);
  background: rgba(192, 96, 59, 0.08);
  border: 1px solid var(--rust-dim);
  border-radius: 7px;
  padding: 8px 10px;
  margin-bottom: 10px;
  line-height: 1.6;
}
.fr-input, .fr-textarea, select.fr-input {
  width: 100%;
  background: var(--panel-2);
  border: 1px solid var(--hairline);
  color: var(--light);
  border-radius: 7px;
  padding: 9px 10px;
  font-size: 14px;
  margin-bottom: 8px;
  font-family: inherit;
}
.fr-input::placeholder, .fr-textarea::placeholder { color: #6B7A73; }
.fr-input:focus, .fr-textarea:focus { outline: 2px solid var(--fresh-dim); border-color: var(--fresh); }
.fr-textarea { resize: vertical; min-height: 54px; }
.fr-label { font-size: 11px; color: var(--muted); margin-bottom: 4px; display: block; letter-spacing: 0.03em; }

.fr-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  justify-content: center;
  background: var(--fresh);
  color: #10230C;
  border: none;
  border-radius: 7px;
  padding: 9px 14px;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  width: 100%;
}
.fr-btn:active { transform: scale(0.98); }
.fr-btn:disabled { background: var(--panel-2); color: var(--muted); cursor: not-allowed; }

.fr-chip-input-row { display: flex; gap: 6px; margin-bottom: 10px; }
.fr-chip-input-row .fr-input { margin-bottom: 0; }
.fr-icon-btn {
  background: var(--fresh-dim);
  color: var(--fresh);
  border: none;
  border-radius: 7px;
  width: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.fr-fridge-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--panel);
  border: 1px solid var(--hairline);
  border-radius: 999px;
  padding: 7px 8px 7px 12px;
  font-size: 13.5px;
  margin: 0 6px 8px 0;
}
.fr-fridge-chip button {
  background: none;
  border: none;
  color: var(--muted);
  cursor: pointer;
  display: flex;
}
.fr-fridge-chip button:hover { color: var(--rust); }
.fr-fridge-wrap { display: flex; flex-wrap: wrap; padding-top: 4px; }

.fr-subtabs { display: flex; gap: 6px; margin-bottom: 14px; }
.fr-subtab-btn {
  flex: 1;
  background: var(--panel);
  border: 1px solid var(--hairline);
  color: var(--muted);
  padding: 9px;
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
}
.fr-subtab-btn.active { background: var(--fresh-dim); color: var(--fresh); border-color: var(--fresh-dim); }

.fr-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  background: var(--panel);
  border-top: 1px solid var(--hairline);
  display: flex;
  padding: 8px 6px calc(8px + env(safe-area-inset-bottom, 0px));
}
.fr-nav-btn {
  flex: 1;
  background: none;
  border: none;
  color: var(--muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  font-size: 10.5px;
  font-family: "Space Grotesk", sans-serif;
  letter-spacing: 0.05em;
  padding: 6px 0;
  cursor: pointer;
  border-radius: 8px;
}
.fr-nav-btn.active { color: var(--fresh); background: rgba(111,162,92,0.1); }

.fr-count-pill {
  font-family: "Space Grotesk", sans-serif;
  font-size: 10.5px;
  font-weight: 700;
  background: var(--panel-2);
  color: var(--muted);
  border-radius: 999px;
  padding: 1px 7px;
}

/* --- Cooking mode --- */
.fr-cooking-overlay {
  position: fixed;
  inset: 0;
  background: var(--bg);
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  z-index: 50;
}
.fr-cooking-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: max(18px, env(safe-area-inset-top)) 16px 12px;
  border-bottom: 1px solid var(--hairline);
  flex-shrink: 0;
}
.fr-cooking-close {
  background: var(--panel-2);
  border: none;
  color: var(--light);
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}
.fr-cooking-title { font-size: 16px; font-weight: 700; flex: 1; }
.fr-cooking-photo {
  width: 100%;
  max-height: 200px;
  object-fit: cover;
  display: block;
  flex-shrink: 0;
}
.fr-cooking-info {
  padding: 14px 16px;
  border-bottom: 1px solid var(--hairline);
  background: var(--panel);
  flex-shrink: 0;
}
.fr-cooking-ingredients-fixed {
  padding: 12px 16px 14px;
  border-bottom: 1px solid var(--hairline);
  background: var(--panel);
  flex-shrink: 0;
}
.fr-cooking-ing-label {
  font-family: "Space Grotesk", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 6px;
}
.fr-cooking-steps-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 18px 16px 32px;
  -webkit-overflow-scrolling: touch;
}
.fr-flow-progress {
  font-family: "Space Grotesk", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.fr-flow-progress-bar {
  flex: 1;
  height: 4px;
  border-radius: 999px;
  background: var(--panel-2);
  overflow: hidden;
}
.fr-flow-progress-fill {
  height: 100%;
  background: var(--fresh);
  border-radius: 999px;
  transition: width 0.25s ease;
}
.fr-flow {
  position: relative;
}
.fr-flow-item {
  display: flex;
  gap: 12px;
  align-items: stretch;
}
.fr-flow-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
  width: 30px;
}
.fr-flow-badge {
  width: 28px;
  height: 28px;
  min-height: 28px;
  border-radius: 50%;
  background: var(--panel-2);
  color: var(--muted);
  border: 1.5px solid var(--hairline);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Space Grotesk", sans-serif;
  font-weight: 700;
  font-size: 12px;
  flex-shrink: 0;
  z-index: 1;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}
.fr-flow-badge.done {
  background: var(--fresh);
  color: #10230c;
  border-color: var(--fresh);
}
.fr-flow-line {
  flex: 1;
  width: 2px;
  min-height: 14px;
  background: var(--hairline);
  margin: 2px 0;
}
.fr-flow-line.done { background: var(--fresh-dim); }
.fr-flow-item:last-child .fr-flow-line { display: none; }
.fr-flow-card-wrap { flex: 1; padding-bottom: 18px; min-width: 0; }
.fr-flow-item:last-child .fr-flow-card-wrap { padding-bottom: 0; }
.fr-flow-card {
  position: relative;
  background: var(--panel);
  border: 1px solid var(--hairline);
  border-radius: 9px;
  padding: 11px 13px;
  font-size: 14.5px;
  line-height: 1.65;
  color: var(--light);
  cursor: pointer;
  transition: opacity 0.15s ease, border-color 0.15s ease;
}
.fr-flow-card::before {
  content: "";
  position: absolute;
  left: -7px;
  top: 11px;
  width: 0;
  height: 0;
  border-top: 6px solid transparent;
  border-bottom: 6px solid transparent;
  border-right: 7px solid var(--panel);
}
.fr-flow-card:active { background: var(--panel-2); }
.fr-flow-card.done {
  opacity: 0.5;
  text-decoration: line-through;
  border-color: var(--fresh-dim);
}
.fr-flow-hint {
  font-size: 11px;
  color: var(--muted);
  margin-top: 2px;
}
`;

const STORAGE_KEY_RECIPES = "recipes";
const STORAGE_KEY_FOOD = "fridge_food";
const STORAGE_KEY_SEASONING = "fridge_seasoning";
const STORAGE_KEY_FRIDGE_LEGACY = "fridge";
const GENRE_OPTIONS = ["主食", "主菜", "副菜", "汁物・スープ", "デザート", "その他"];

function parseLines(text) {
  let lines = text
    .split(/\n/)
    .map((l) => l.replace(/^[\s・\-‐–—•]+/, "").trim())
    .filter(Boolean);
  if (lines.length <= 1) {
    lines = text
      .split(/[,、]/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return lines;
}

function toHalfWidthDigits(s) {
  return s
    .replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0))
    .replace(/／/g, "/")
    .replace(/．/g, ".");
}

function parseAmountNumber(s) {
  if (!s) return null;
  if (s.includes("/")) {
    const [num, den] = s.split("/").map(Number);
    return den ? num / den : Number(num) || null;
  }
  const n = parseFloat(s);
  return isNaN(n) ? null : n;
}

function parseIngredientLine(rawLine) {
  const line = toHalfWidthDigits(rawLine).trim();
  const idx = line.search(/[\s\u3000]/);
  if (idx === -1) {
    return { name: line, amount: null, unit: "", raw: line };
  }
  const name = line.slice(0, idx).trim();
  const qtyPhrase = line.slice(idx).trim();

  let m = qtyPhrase.match(/^([0-9]+(?:[.\/][0-9]+)?)\s*(.*)$/);
  if (m) {
    return { name, amount: parseAmountNumber(m[1]), unit: m[2].trim(), raw: line };
  }
  m = qtyPhrase.match(/^(.*?)([0-9]+(?:[.\/][0-9]+)?)$/);
  if (m && m[2] && m[1] !== qtyPhrase) {
    return { name, amount: parseAmountNumber(m[2]), unit: m[1].trim(), raw: line, unitPrefix: true };
  }
  return { name, amount: null, unit: qtyPhrase, raw: line };
}

function parseIngredientLines(text) {
  return parseLines(text).map(parseIngredientLine);
}

function ingName(ing) {
  return typeof ing === "string" ? ing : ing.name;
}

// Claude/Geminiなどに貼り付け用プロンプトで出力させた
// *レシピ名* / *分量* / *材料* / *手順* 形式のテキストを分解する。
// 「*」1〜2個で囲まれた見出し行を区切りとして認識する(**太字**表記にも対応)。
const PASTE_SECTION_HEADER_RE = /^\s*\*{1,2}\s*(.+?)\s*\*{1,2}\s*[:：]?\s*$/;

function detectPasteSection(label) {
  const l = label.replace(/[\s　]/g, "");
  if (/レシピ名|タイトル|料理名/.test(l)) return "title";
  if (/url|URL|リンク/i.test(l)) return "url";
  if (/分量|人数|人前/.test(l)) return "servings";
  if (/材料/.test(l)) return "ingredients";
  if (/手順|作り方/.test(l)) return "steps";
  return null;
}

function parsePastedRecipe(text) {
  const lines = String(text || "").replace(/\r\n/g, "\n").split("\n");
  const sections = { title: [], url: [], servings: [], ingredients: [], steps: [] };
  let current = null;

  for (const rawLine of lines) {
    const m = rawLine.match(PASTE_SECTION_HEADER_RE);
    if (m) {
      const sec = detectPasteSection(m[1]);
      if (sec) {
        current = sec;
        continue;
      }
    }
    if (current && rawLine.trim() !== "") {
      sections[current].push(rawLine.trim());
    }
  }

  const servingsText = toHalfWidthDigits(sections.servings.join(" "));
  const servingsMatch = servingsText.match(/([0-9]+(?:\.[0-9]+)?)/);

  const stripBullet = (l) => l.replace(/^[-・*]\s*/, "");
  const stripNumbering = (l) => l.replace(/^[\s]*[0-9０-９]+[.．)、\s]\s*/, "");

  const urlText = sections.url.join(" ").trim();
  const urlMatch = urlText.match(/https?:\/\/\S+/);

  return {
    title: sections.title.join(" ").trim(),
    url: urlMatch ? urlMatch[0] : (urlText && !/^\(.*\)$/.test(urlText) ? urlText : ""),
    servings: servingsMatch ? Number(servingsMatch[1]) : null,
    ingredientsText: sections.ingredients.map(stripBullet).join("\n"),
    stepsText: sections.steps.map((l) => stripBullet(stripNumbering(l))).join("\n"),
    found:
      sections.title.length > 0 ||
      sections.ingredients.length > 0 ||
      sections.steps.length > 0,
  };
}

const RECIPE_EXTRACT_PROMPT = `以下のレシピURLの内容を読み取り、次のフォーマットだけを出力してください。前置きや説明、感想などは一切不要です。

URL: (ここにレシピのURLを貼ってください)

---
出力フォーマット(見出しの記号 * は必ずそのまま残してください):

*レシピ名*
(レシピの名前)

*URL*
(上で渡したURLをそのまま書いてください)

*分量*
(例: 2人前)

*材料*
(食材名と分量を1行に1つ。「食材名　分量」の順番で書いてください。例: 鶏むね肉 300g)

*手順*
(手順を1つずつ1行ずつ書いてください。番号を付けても付けなくても構いません)`;

function ingEditLine(ing) {
  return typeof ing === "string" ? ing : ing.raw || ing.name;
}

function formatAmount(n) {
  if (n == null || isNaN(n)) return null;
  const rounded = Math.round(n * 100) / 100;
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded).replace(/0+$/, "").replace(/\.$/, "");
}

function ingredientDisplay(ing, factor) {
  if (typeof ing === "string") return ing;
  if (ing.amount == null) {
    return [ing.name, ing.unit].filter(Boolean).join(" ");
  }
  const scaled = formatAmount(ing.amount * factor);
  const qty = ing.unitPrefix ? `${ing.unit}${scaled}` : `${scaled}${ing.unit}`;
  return `${ing.name} ${qty}`.trim();
}

function normalize(s) {
  return s.trim().toLowerCase();
}

// カタカナ→ひらがな変換(アルゴリズムで機械的に変換できる範囲)
function kataToHira(str) {
  return str.replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

// 食材名によく使われる漢字表記→ひらがな読みの辞書。
// 「卵」で登録されたレシピが「たまご」という検索にもヒットするように、
// 分かっている範囲で変換テーブルを持たせている(未収録の漢字はそのまま)。
const INGREDIENT_READINGS = {
  // 卵・乳製品
  "卵黄": "らんおう", "卵白": "らんぱく", "鶏卵": "けいらん", "卵": "たまご", "玉子": "たまご",
  "牛乳": "ぎゅうにゅう", "生クリーム": "なまくりーむ",
  // 野菜
  "玉ねぎ": "たまねぎ", "玉葱": "たまねぎ", "人参": "にんじん", "大根": "だいこん",
  "白菜": "はくさい", "胡瓜": "きゅうり", "茄子": "なす", "南瓜": "かぼちゃ",
  "馬鈴薯": "じゃがいも", "生姜": "しょうが", "大蒜": "にんにく", "長葱": "ながねぎ",
  "葱": "ねぎ", "牛蒡": "ごぼう", "蓮根": "れんこん", "筍": "たけのこ",
  "椎茸": "しいたけ", "舞茸": "まいたけ", "榎茸": "えのき", "小松菜": "こまつな",
  "大豆": "だいず", "枝豆": "えだまめ", "豆腐": "とうふ", "ほうれん草": "ほうれんそう",
  "青梗菜": "ちんげんさい", "秋葵": "おくら", "紫蘇": "しそ", "大葉": "おおば",
  "水菜": "みずな", "白葱": "しろねぎ", "生椎茸": "なましいたけ", "分葱": "わけぎ",
  "百合根": "ゆりね", "山芋": "やまいも", "長芋": "ながいも", "里芋": "さといも",
  "蕪": "かぶ", "みょうが": "みょうが", "分量外": "ぶんりょうがい",
  // 肉類
  "鶏肉": "とりにく", "鶏むね肉": "とりむねにく", "鶏胸肉": "とりむねにく",
  "鶏もも肉": "とりももにく", "鶏腿肉": "とりももにく", "豚肉": "ぶたにく",
  "牛肉": "ぎゅうにく", "挽肉": "ひきにく", "合挽き肉": "あいびきにく",
  "鶏ひき肉": "とりひきにく", "豚ひき肉": "ぶたひきにく", "牛ひき肉": "ぎゅうひきにく",
  "豚バラ肉": "ぶたばらにく", "豚肩ロース": "ぶたかたろーす", "鶏手羽先": "とりてばさき",
  "鶏手羽元": "とりてばもと", "鶏軟骨": "とりなんこつ", "牛薄切り肉": "ぎゅううすぎりにく",
  "豚薄切り肉": "ぶたうすぎりにく", "厚揚げ": "あつあげ", "油揚げ": "あぶらあげ",
  // 魚介類
  "魚": "さかな", "鮭": "さけ", "鯖": "さば", "鰤": "ぶり", "鮪": "まぐろ",
  "鰹": "かつお", "秋刀魚": "さんま", "海老": "えび", "蛸": "たこ", "烏賊": "いか",
  "帆立": "ほたて", "浅蜊": "あさり", "蜆": "しじみ", "牡蠣": "かき", "鱈": "たら",
  "鰯": "いわし", "鰻": "うなぎ", "鯵": "あじ", "鰆": "さわら", "河豚": "ふぐ",
  "鮎": "あゆ", "鮭切り身": "さけきりみ",
  // 調味料・粉物
  "醤油": "しょうゆ", "味噌": "みそ", "砂糖": "さとう", "塩": "しお",
  "味醂": "みりん", "胡椒": "こしょう", "料理酒": "りょうりしゅ",
  "胡麻油": "ごまあぶら", "胡麻": "ごま", "片栗粉": "かたくりこ",
  "小麦粉": "こむぎこ", "薄力粉": "はくりきこ", "強力粉": "きょうりきこ",
  "出汁": "だし", "顆粒だし": "かりゅうだし", "白味噌": "しろみそ", "赤味噌": "あかみそ",
  "米酢": "こめず", "穀物酢": "こくもつず", "白胡椒": "しろこしょう", "黒胡椒": "くろこしょう",
  "鰹節": "かつおぶし", "昆布": "こんぶ", "山椒": "さんしょう", "唐辛子": "とうがらし",
  // 米・穀類
  "米": "こめ", "御飯": "ごはん", "麺": "めん", "素麺": "そうめん", "饂飩": "うどん",
  // 果物
  "林檎": "りんご", "蜜柑": "みかん", "苺": "いちご", "檸檬": "れもん",
  "葡萄": "ぶどう", "桃": "もも", "梨": "なし", "西瓜": "すいか", "柿": "かき",
  "杏": "あんず", "柚子": "ゆず", "無花果": "いちじく",
};
const INGREDIENT_READING_KEYS = Object.keys(INGREDIENT_READINGS).sort(
  (a, b) => b.length - a.length
);

// ひらがな/カタカナ/一部の漢字表記の揺れを吸収した検索用キーに変換する
function toSearchKey(str) {
  let s = kataToHira(str);
  for (const key of INGREDIENT_READING_KEYS) {
    if (s.includes(key)) {
      s = s.split(key).join(INGREDIENT_READINGS[key]);
    }
  }
  return s;
}

function normalizeForSearch(s) {
  return toSearchKey(normalize(s));
}

function resizeImageFile(file, maxDim = 640, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round(height * (maxDim / width));
            width = maxDim;
          } else {
            width = Math.round(width * (maxDim / height));
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => reject(new Error("画像の読み込みに失敗しました"));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error("ファイルの読み込みに失敗しました"));
    reader.readAsDataURL(file);
  });
}

function matchIngredient(ingredientName, fridgeItems) {
  const n = normalizeForSearch(ingredientName);
  return fridgeItems.some((f) => {
    const nf = normalizeForSearch(f);
    return nf.includes(n) || n.includes(nf);
  });
}

function RecipeCard({ r, forceTagType, fridgeList, onEdit, onDelete, onOpen }) {
  const tagType =
    forceTagType || (r.missingCount === 0 ? "fresh" : r.missingCount <= 3 ? "warn" : "rust");
  const tagLabel =
    r.missingCount === undefined
      ? "食材未登録"
      : r.missingCount === 0
      ? "作れる"
      : `あと${r.missingCount}種類足りない`;

  return (
    <div
      className="fr-card"
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") onOpen();
      }}
    >
      <div className={`fr-tag fr-tag-${tagType}`}>{tagLabel}</div>
      <div className="fr-card-row">
        <div className="fr-card-left">
          {r.genre && <div className="fr-genre-chip">{r.genre}</div>}
          <div className="fr-recipe-title">{r.title}</div>
          {r.ingredients && r.ingredients.length > 0 ? (
            <div className="fr-ing-row">
              {r.ingredients.map((ing, idx) => {
                const has = matchIngredient(ingName(ing), fridgeList);
                return (
                  <span key={idx} className={`fr-ing-chip ${has ? "have" : "miss"}`}>
                    {ingredientDisplay(ing, 1)}
                  </span>
                );
              })}
            </div>
          ) : (
            <div style={{ fontSize: 12, color: "var(--muted)" }}>材料が未登録です</div>
          )}
        </div>
        {r.photo && (
          <div className="fr-card-photo">
            <img src={r.photo} alt="" />
          </div>
        )}
      </div>
      <button
        className="fr-del-btn"
        style={{ right: 40 }}
        onClick={(e) => {
          e.stopPropagation();
          onEdit();
        }}
        aria-label="レシピを編集"
      >
        ✎
      </button>
      <button
        className="fr-del-btn"
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        aria-label="レシピを削除"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}

function CookingView({ recipe, fridgeList, onClose }) {
  const baseServings = recipe.servings || 4;
  const [servings, setServings] = useState(baseServings);
  const factor = (Number(servings) || baseServings) / baseServings;
  const ingredients = recipe.ingredients || [];
  const steps = recipe.steps || [];
  const [doneSteps, setDoneSteps] = useState([]);

  function toggleStep(i) {
    setDoneSteps((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  }

  return (
    <div className="fr-cooking-overlay">
      <div className="fr-cooking-header">
        <button className="fr-cooking-close" onClick={onClose} aria-label="閉じる">
          <X size={18} />
        </button>
        <div className="fr-cooking-title">{recipe.title}</div>
      </div>

      {recipe.photo && <img className="fr-cooking-photo" src={recipe.photo} alt="" />}

      {(recipe.genre || recipe.url || recipe.memo) && (
        <div className="fr-cooking-info">
          {recipe.genre && <div className="fr-genre-chip">{recipe.genre}</div>}
          {recipe.url && (
            <a
              className="fr-recipe-link"
              href={recipe.url}
              target="_blank"
              rel="noreferrer"
              style={{ display: "flex", marginTop: 8 }}
            >
              <LinkIcon size={11} /> {recipe.url}
            </a>
          )}
          {recipe.memo && <div className="fr-recipe-memo" style={{ marginTop: 8, marginBottom: 0 }}>{recipe.memo}</div>}
        </div>
      )}

      <div className="fr-cooking-ingredients-fixed">
        <div className="fr-cooking-ing-label">材料</div>
        {ingredients.length > 0 && (
          <div className="fr-servings-row" style={{ margin: "0 0 8px" }}>
            <button className="fr-stepper-btn" onClick={() => setServings((s) => Math.max(1, Number(s) - 1))} aria-label="人数を減らす">
              <Minus size={13} />
            </button>
            <span className="fr-servings-label fr-mono">{servings}人前</span>
            <button className="fr-stepper-btn" onClick={() => setServings((s) => Number(s) + 1)} aria-label="人数を増やす">
              <Plus size={13} />
            </button>
          </div>
        )}
        {ingredients.length > 0 ? (
          <div className="fr-ing-row">
            {ingredients.map((ing, idx) => {
              const has = matchIngredient(ingName(ing), fridgeList);
              return (
                <span key={idx} className={`fr-ing-chip ${has ? "have" : "miss"}`}>
                  {ingredientDisplay(ing, factor)}
                </span>
              );
            })}
          </div>
        ) : (
          <div style={{ fontSize: 12, color: "var(--muted)" }}>材料が登録されていません。</div>
        )}
      </div>

      <div className="fr-cooking-steps-scroll">
        {steps.length > 0 ? (
          <>
            <div className="fr-flow-progress">
              <span className="fr-mono">
                {doneSteps.length}/{steps.length}
              </span>
              <div className="fr-flow-progress-bar">
                <div
                  className="fr-flow-progress-fill"
                  style={{ width: `${(doneSteps.length / steps.length) * 100}%` }}
                />
              </div>
            </div>
            <div className="fr-flow">
              {steps.map((s, i) => {
                const done = doneSteps.includes(i);
                return (
                  <div className="fr-flow-item" key={i}>
                    <div className="fr-flow-node">
                      <div className={`fr-flow-badge fr-mono ${done ? "done" : ""}`}>
                        {done ? "✓" : i + 1}
                      </div>
                      <div className={`fr-flow-line ${done ? "done" : ""}`} />
                    </div>
                    <div className="fr-flow-card-wrap">
                      <div
                        className={`fr-flow-card ${done ? "done" : ""}`}
                        role="button"
                        tabIndex={0}
                        onClick={() => toggleStep(i)}
                        onKeyDown={(e) => e.key === "Enter" && toggleStep(i)}
                      >
                        {s}
                      </div>
                      {i === 0 && !done && (
                        <div className="fr-flow-hint">タップで完了にできます</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <div className="fr-empty">手順が登録されていません。</div>
        )}
      </div>
    </div>
  );
}

export default function FridgeRecipeApp() {
  const [tab, setTab] = useState("cook");
  const [recipes, setRecipes] = useState([]);
  const [foodItems, setFoodItems] = useState([]);
  const [seasonings, setSeasonings] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formMode, setFormMode] = useState("manual");
  const [pasteText, setPasteText] = useState("");
  const [pasteNotice, setPasteNotice] = useState("");
  const [promptCopied, setPromptCopied] = useState(false);
  const promptTextareaRef = useRef(null);
  const [formTitle, setFormTitle] = useState("");
  const [formUrl, setFormUrl] = useState("");
  const [formMemo, setFormMemo] = useState("");
  const [formGenre, setFormGenre] = useState(GENRE_OPTIONS[0]);
  const [formServings, setFormServings] = useState(4);
  const [formIngredients, setFormIngredients] = useState("");
  const [formSteps, setFormSteps] = useState("");
  const [formPhoto, setFormPhoto] = useState("");
  const [photoProcessing, setPhotoProcessing] = useState(false);

  const [fridgeSubTab, setFridgeSubTab] = useState("food");
  const [foodInput, setFoodInput] = useState("");
  const [seasoningInput, setSeasoningInput] = useState("");

  const [searchQuery, setSearchQuery] = useState("");

  const [cookingId, setCookingId] = useState(null);

  useEffect(() => {
    (async () => {
      let food = [];
      let seasoning = [];
      try {
        const r = await window.storage.get(STORAGE_KEY_RECIPES);
        setRecipes(r ? JSON.parse(r.value) : []);
      } catch {
        setRecipes([]);
      }
      try {
        const f = await window.storage.get(STORAGE_KEY_FOOD);
        food = f ? JSON.parse(f.value) : [];
      } catch {
        food = [];
      }
      try {
        const s = await window.storage.get(STORAGE_KEY_SEASONING);
        seasoning = s ? JSON.parse(s.value) : [];
      } catch {
        seasoning = [];
      }
      if (food.length === 0 && seasoning.length === 0) {
        try {
          const legacy = await window.storage.get(STORAGE_KEY_FRIDGE_LEGACY);
          if (legacy) {
            food = JSON.parse(legacy.value);
            window.storage.set(STORAGE_KEY_FOOD, JSON.stringify(food)).catch(() => {});
          }
        } catch {
          // 旧データなし
        }
      }
      setFoodItems(food);
      setSeasonings(seasoning);
      setLoaded(true);
    })();
  }, []);

  async function saveRecipes(next) {
    setRecipes(next);
    try {
      await window.storage.set(STORAGE_KEY_RECIPES, JSON.stringify(next));
    } catch {
      setError("保存に失敗しました。もう一度試してください。");
    }
  }
  async function saveFood(next) {
    setFoodItems(next);
    try {
      await window.storage.set(STORAGE_KEY_FOOD, JSON.stringify(next));
    } catch {
      setError("保存に失敗しました。もう一度試してください。");
    }
  }
  async function saveSeasoning(next) {
    setSeasonings(next);
    try {
      await window.storage.set(STORAGE_KEY_SEASONING, JSON.stringify(next));
    } catch {
      setError("保存に失敗しました。もう一度試してください。");
    }
  }

  const fridgeAll = useMemo(() => [...foodItems, ...seasonings], [foodItems, seasonings]);

  function resetForm() {
    setFormTitle("");
    setFormUrl("");
    setFormMemo("");
    setFormIngredients("");
    setFormSteps("");
    setFormPhoto("");
    setFormGenre(GENRE_OPTIONS[0]);
    setFormServings(4);
    setEditingId(null);
    setShowForm(false);
    setFormMode("manual");
    setPasteText("");
    setPasteNotice("");
  }

  function applyPastedRecipe() {
    const parsed = parsePastedRecipe(pasteText);
    if (!parsed.found) {
      setPasteNotice("フォーマットを認識できませんでした。*レシピ名* *分量* *材料* *手順* の見出しが含まれているか確認してください。");
      return;
    }
    if (parsed.title) setFormTitle(parsed.title);
    if (parsed.url) setFormUrl(parsed.url);
    if (parsed.servings) setFormServings(parsed.servings);
    if (parsed.ingredientsText) setFormIngredients(parsed.ingredientsText);
    if (parsed.stepsText) setFormSteps(parsed.stepsText);
    setPasteNotice("");
    setFormMode("manual");
  }

  function copyExtractPrompt() {
    const text = RECIPE_EXTRACT_PROMPT;

    const legacyCopy = () => {
      const el = promptTextareaRef.current;
      if (!el) return false;
      try {
        el.focus();
        el.select();
        el.setSelectionRange(0, text.length);
        const ok = document.execCommand("copy");
        return ok;
      } catch {
        return false;
      }
    };

    const onSuccess = () => {
      setPromptCopied(true);
      setPasteNotice("");
      setTimeout(() => setPromptCopied(false), 2000);
    };
    const onFailure = () => {
      setPasteNotice(
        "自動コピーができませんでした。下のプロンプト欄をタップすると全選択されるので、そのままコピーしてください。"
      );
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess, () => {
        if (legacyCopy()) onSuccess();
        else onFailure();
      });
    } else if (legacyCopy()) {
      onSuccess();
    } else {
      onFailure();
    }
  }

  async function handlePhotoChange(file) {
    if (!file) return;
    setPhotoProcessing(true);
    try {
      const dataUrl = await resizeImageFile(file);
      setFormPhoto(dataUrl);
    } catch {
      setError("写真の読み込みに失敗しました。もう一度試してください。");
    } finally {
      setPhotoProcessing(false);
    }
  }

  function addRecipe() {
    if (!formTitle.trim()) return;
    const data = {
      title: formTitle.trim(),
      url: formUrl.trim(),
      memo: formMemo.trim(),
      genre: formGenre,
      servings: Number(formServings) || 4,
      ingredients: parseIngredientLines(formIngredients),
      steps: parseLines(formSteps),
      photo: formPhoto || "",
    };
    let next;
    if (editingId) {
      next = recipes.map((r) => (r.id === editingId ? { ...r, ...data } : r));
    } else {
      next = [{ id: Date.now().toString(36), ...data }, ...recipes];
    }
    saveRecipes(next);
    resetForm();
  }

  function editRecipe(r) {
    setEditingId(r.id);
    setFormTitle(r.title || "");
    setFormUrl(r.url || "");
    setFormMemo(r.memo || "");
    setFormGenre(r.genre || GENRE_OPTIONS[0]);
    setFormServings(r.servings || 4);
    setFormIngredients((r.ingredients || []).map(ingEditLine).join("\n"));
    setFormSteps((r.steps || []).join("\n"));
    setFormPhoto(r.photo || "");
    setShowForm(true);
  }

  function deleteRecipe(id) {
    saveRecipes(recipes.filter((r) => r.id !== id));
  }

  function addToList(rawInput, list, saveFn, setInputFn) {
    const items = parseLines(rawInput);
    if (items.length === 0) return;
    const merged = [...list];
    items.forEach((it) => {
      if (!merged.some((m) => normalize(m) === normalize(it))) merged.push(it);
    });
    saveFn(merged);
    setInputFn("");
  }

  function exportData() {
    const payload = {
      exportedAt: new Date().toISOString(),
      recipes,
      food: foodItems,
      seasoning: seasonings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fridge-recipes-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function importData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (Array.isArray(parsed.recipes)) saveRecipes(parsed.recipes);
        if (Array.isArray(parsed.food)) saveFood(parsed.food);
        else if (Array.isArray(parsed.fridge)) saveFood(parsed.fridge);
        if (Array.isArray(parsed.seasoning)) saveSeasoning(parsed.seasoning);
      } catch {
        setError("インポートに失敗しました。ファイルの中身を確認してください。");
      }
    };
    reader.readAsText(file);
  }

  const evaluated = useMemo(() => {
    return recipes
      .filter((r) => r.ingredients && r.ingredients.length > 0)
      .map((r) => {
        const missing = r.ingredients.filter((i) => !matchIngredient(ingName(i), fridgeAll));
        return { ...r, missing, missingCount: missing.length };
      })
      .sort((a, b) => a.missingCount - b.missingCount);
  }, [recipes, fridgeAll]);

  const canCook = evaluated.filter((r) => r.missingCount === 0);
  const almost = evaluated.filter((r) => r.missingCount >= 1 && r.missingCount <= 3);
  const noIngredients = recipes.filter((r) => !r.ingredients || r.ingredients.length === 0);

  const searchedRecipes = recipes.filter((r) =>
    searchQuery.trim()
      ? (r.ingredients || []).some((i) =>
          normalizeForSearch(ingName(i)).includes(normalizeForSearch(searchQuery))
        )
      : true
  );

  const cookingRecipe = cookingId ? recipes.find((r) => r.id === cookingId) : null;

  if (cookingRecipe) {
    return (
      <div className="fr-app" style={{ paddingBottom: 0 }}>
        <style>{STYLE}</style>
        <CookingView recipe={cookingRecipe} fridgeList={fridgeAll} onClose={() => setCookingId(null)} />
      </div>
    );
  }

  return (
    <div className="fr-app">
      <style>{STYLE}</style>

      <div className="fr-header">
        <div className="fr-eyebrow">FRIDGE TO PLATE</div>
        <div className="fr-title">今日、なに作る?</div>
      </div>

      <div className="fr-body">
        {!loaded && <div className="fr-empty">読み込み中...</div>}
        {error && <div className="fr-empty" style={{ color: "var(--rust)" }}>{error}</div>}

        {loaded && tab === "cook" && (
          <>
            {recipes.length === 0 && (
              <div className="fr-empty">
                まだレシピがありません。<br />
                「レシピ」タブから、気になるレシピを保存しましょう。
              </div>
            )}
            {canCook.length === 0 && almost.length === 0 && recipes.length > 0 && (
              <div className="fr-empty">
                あと3種類以内の買い足しで作れるレシピはまだありません。<br />
                冷蔵庫の食材を追加するか、レシピを見直してみましょう。
              </div>
            )}
            {canCook.length > 0 && (
              <>
                <div className="fr-section-label">今すぐ作れる ({canCook.length})</div>
                {canCook.map((r) => (
                  <RecipeCard key={r.id} r={r} fridgeList={fridgeAll} onEdit={() => editRecipe(r)} onDelete={() => deleteRecipe(r.id)} onOpen={() => setCookingId(r.id)} />
                ))}
              </>
            )}
            {almost.length > 0 && (
              <>
                <div className="fr-section-label">あと3種類以内で作れる</div>
                {almost.map((r) => (
                  <RecipeCard key={r.id} r={r} fridgeList={fridgeAll} onEdit={() => editRecipe(r)} onDelete={() => deleteRecipe(r.id)} onOpen={() => setCookingId(r.id)} />
                ))}
              </>
            )}
            {noIngredients.length > 0 && (
              <>
                <div className="fr-section-label">材料が未登録のレシピ</div>
                {noIngredients.map((r) => (
                  <RecipeCard key={r.id} r={r} forceTagType="rust" fridgeList={fridgeAll} onEdit={() => editRecipe(r)} onDelete={() => deleteRecipe(r.id)} onOpen={() => setCookingId(r.id)} />
                ))}
              </>
            )}
          </>
        )}

        {loaded && tab === "recipes" && (
          <>
            {!showForm && (
              <button
                className="fr-btn"
                onClick={() => {
                  resetForm();
                  setShowForm(true);
                }}
                style={{ marginBottom: 14 }}
              >
                <Plus size={16} /> レシピを保存
              </button>
            )}

            {showForm && (
              <div className="fr-form">
                <div className="fr-recipe-title" style={{ marginBottom: 8 }}>
                  {editingId ? "レシピを編集" : "新しいレシピ"}
                </div>

                <div className="fr-form-tabs">
                  <button
                    type="button"
                    className={`fr-form-tab ${formMode === "manual" ? "active" : ""}`}
                    onClick={() => setFormMode("manual")}
                  >
                    手動で入力
                  </button>
                  <button
                    type="button"
                    className={`fr-form-tab ${formMode === "paste" ? "active" : ""}`}
                    onClick={() => setFormMode("paste")}
                  >
                    貼り付けで入力
                  </button>
                </div>

                {formMode === "paste" && (
                  <div>
                    <div className="fr-paste-hint">
                      Claude や Gemini にレシピのURLを渡して、材料・手順を整理してもらってから貼り付けると、自動で下の項目に振り分けられます。
                      <ol>
                        <li>下の「AIへのプロンプトをコピー」を押す</li>
                        <li>Claude / Gemini に貼り付け、URL部分を差し替えて送信</li>
                        <li>返ってきたテキストを丸ごとコピーし、下の枠に貼り付け</li>
                        <li>「項目に反映する」を押す</li>
                      </ol>
                    </div>
                    <button
                      type="button"
                      className="fr-btn"
                      style={{ background: "var(--panel-2)", color: "var(--fresh)", marginBottom: 10 }}
                      onClick={copyExtractPrompt}
                    >
                      {promptCopied ? "コピーしました" : "AIへのプロンプトをコピー"}
                    </button>
                    {pasteNotice && <div className="fr-paste-notice">{pasteNotice}</div>}
                    <span className="fr-label">↑タップでコピーできない場合は、下の欄をタップすると全選択されます</span>
                    <textarea
                      ref={promptTextareaRef}
                      className="fr-textarea"
                      readOnly
                      value={RECIPE_EXTRACT_PROMPT}
                      onFocus={(e) => e.target.select()}
                      onClick={(e) => e.target.select()}
                      style={{ minHeight: 130, fontSize: 12.5, color: "var(--muted)", marginBottom: 12 }}
                    />
                    <span className="fr-label">AIの回答をここに貼り付け</span>
                    <textarea
                      className="fr-textarea"
                      placeholder={"*レシピ名*\n鶏むね肉の照り焼き\n\n*URL*\nhttps://example.com/recipe/123\n\n*分量*\n2人前\n\n*材料*\n鶏むね肉 300g\n醤油 大さじ2\n\n*手順*\n鶏肉を一口大に切る\nフライパンで焼き色をつける"}
                      value={pasteText}
                      onChange={(e) => setPasteText(e.target.value)}
                      style={{ minHeight: 180 }}
                    />
                    <button
                      type="button"
                      className="fr-btn"
                      onClick={applyPastedRecipe}
                      disabled={!pasteText.trim()}
                      style={{ marginTop: 4 }}
                    >
                      項目に反映する
                    </button>
                  </div>
                )}

                {formMode === "manual" && (
                  <>
                <span className="fr-label">レシピ名</span>
                <input
                  className="fr-input"
                  placeholder="例: 鶏むねの照り焼き"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                />
                <span className="fr-label">ジャンル</span>
                <select className="fr-input" value={formGenre} onChange={(e) => setFormGenre(e.target.value)}>
                  {GENRE_OPTIONS.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
                <span className="fr-label">写真(任意・レシピ一覧の右側に表示されます)</span>
                {formPhoto ? (
                  <div style={{ position: "relative", marginBottom: 10 }}>
                    <img
                      src={formPhoto}
                      alt=""
                      style={{
                        width: "100%",
                        maxHeight: 160,
                        objectFit: "cover",
                        borderRadius: 7,
                        border: "1px solid var(--hairline)",
                        display: "block",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setFormPhoto("")}
                      aria-label="写真を削除"
                      style={{
                        position: "absolute",
                        top: 6,
                        right: 6,
                        background: "rgba(0,0,0,0.55)",
                        border: "none",
                        color: "#fff",
                        borderRadius: 6,
                        width: 26,
                        height: 26,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <label
                    className="fr-btn"
                    style={{ background: "var(--panel-2)", color: "var(--muted)", cursor: "pointer", marginBottom: 10 }}
                  >
                    {photoProcessing ? "読み込み中..." : "写真を選択"}
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) => handlePhotoChange(e.target.files[0])}
                    />
                  </label>
                )}
                <span className="fr-label">何人前の分量ですか?</span>
                <input
                  type="number"
                  min="1"
                  className="fr-input"
                  value={formServings}
                  onChange={(e) => setFormServings(e.target.value)}
                />
                <span className="fr-label">URL(任意)</span>
                <input
                  className="fr-input"
                  placeholder="クックパッドなどのリンク"
                  value={formUrl}
                  onChange={(e) => setFormUrl(e.target.value)}
                />
                <span className="fr-label">メモ(任意)</span>
                <textarea
                  className="fr-textarea"
                  placeholder="味付けのコツ、参考にした点など"
                  value={formMemo}
                  onChange={(e) => setFormMemo(e.target.value)}
                />
                <span className="fr-label">材料(サイトの材料欄をそのままコピペでOK/1行=1品)</span>
                <textarea
                  className="fr-textarea"
                  placeholder={"鶏むね肉　2枚\n醤油　大さじ2\nみりん　大さじ2\n砂糖　大さじ1"}
                  value={formIngredients}
                  onChange={(e) => setFormIngredients(e.target.value)}
                  style={{ minHeight: 90 }}
                />
                <span className="fr-label">手順(任意・サイトの手順欄をコピペでOK)</span>
                <textarea
                  className="fr-textarea"
                  placeholder={"1. 鶏肉を一口大に切る\n2. フライパンで焼き色をつける\n3. 調味料を加えて煮絡める"}
                  value={formSteps}
                  onChange={(e) => setFormSteps(e.target.value)}
                  style={{ minHeight: 90 }}
                />
                <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                  <button className="fr-btn" style={{ background: "var(--panel-2)", color: "var(--muted)" }} onClick={resetForm}>
                    キャンセル
                  </button>
                  <button className="fr-btn" onClick={addRecipe} disabled={!formTitle.trim()}>
                    {editingId ? "更新する" : "保存する"}
                  </button>
                </div>
                  </>
                )}
              </div>
            )}

            {recipes.length === 0 && !showForm && (
              <div className="fr-empty">
                保存したレシピがここに並びます。<br />
                リンクとメモ、使う材料をあわせて登録してください。
              </div>
            )}

            {!showForm && recipes.length > 0 && (
              <>
                <input
                  className="fr-input"
                  placeholder="材料で検索(例: 鶏もも肉)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ marginBottom: 12 }}
                />
                <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                  <button className="fr-btn" style={{ background: "var(--panel-2)", color: "var(--muted)" }} onClick={exportData}>
                    エクスポート
                  </button>
                  <label className="fr-btn" style={{ background: "var(--panel-2)", color: "var(--muted)", cursor: "pointer" }}>
                    インポート
                    <input type="file" accept="application/json" style={{ display: "none" }} onChange={(e) => importData(e.target.files[0])} />
                  </label>
                </div>
              </>
            )}

            {!showForm &&
              searchedRecipes.map((r) => (
                <RecipeCard key={r.id} r={r} fridgeList={fridgeAll} onEdit={() => editRecipe(r)} onDelete={() => deleteRecipe(r.id)} onOpen={() => setCookingId(r.id)} />
              ))}

            {!showForm && searchQuery.trim() && searchedRecipes.length === 0 && (
              <div className="fr-empty">「{searchQuery}」を含むレシピは見つかりませんでした。</div>
            )}
          </>
        )}

        {loaded && tab === "fridge" && (
          <>
            <div className="fr-subtabs">
              <button className={`fr-subtab-btn ${fridgeSubTab === "food" ? "active" : ""}`} onClick={() => setFridgeSubTab("food")}>
                食材 ({foodItems.length})
              </button>
              <button className={`fr-subtab-btn ${fridgeSubTab === "seasoning" ? "active" : ""}`} onClick={() => setFridgeSubTab("seasoning")}>
                調味料 ({seasonings.length})
              </button>
            </div>

            {fridgeSubTab === "food" && (
              <>
                <div className="fr-chip-input-row">
                  <input
                    className="fr-input"
                    placeholder="食材を追加(例: にんじん、卵)"
                    value={foodInput}
                    onChange={(e) => setFoodInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addToList(foodInput, foodItems, saveFood, setFoodInput)}
                  />
                  <button className="fr-icon-btn" onClick={() => addToList(foodInput, foodItems, saveFood, setFoodInput)} aria-label="追加">
                    <Plus size={18} />
                  </button>
                </div>
                {foodItems.length === 0 ? (
                  <div className="fr-empty">食材が登録されていません。</div>
                ) : (
                  <div className="fr-fridge-wrap">
                    {foodItems.map((item) => (
                      <span className="fr-fridge-chip" key={item}>
                        <Tag size={11} />
                        {item}
                        <button onClick={() => saveFood(foodItems.filter((f) => f !== item))} aria-label={`${item}を削除`}>
                          <X size={13} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}

            {fridgeSubTab === "seasoning" && (
              <>
                <div className="fr-chip-input-row">
                  <input
                    className="fr-input"
                    placeholder="調味料を追加(例: 醤油、みりん)"
                    value={seasoningInput}
                    onChange={(e) => setSeasoningInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addToList(seasoningInput, seasonings, saveSeasoning, setSeasoningInput)}
                  />
                  <button className="fr-icon-btn" onClick={() => addToList(seasoningInput, seasonings, saveSeasoning, setSeasoningInput)} aria-label="追加">
                    <Plus size={18} />
                  </button>
                </div>
                {seasonings.length === 0 ? (
                  <div className="fr-empty">調味料が登録されていません。</div>
                ) : (
                  <div className="fr-fridge-wrap">
                    {seasonings.map((item) => (
                      <span className="fr-fridge-chip" key={item}>
                        <Tag size={11} />
                        {item}
                        <button onClick={() => saveSeasoning(seasonings.filter((f) => f !== item))} aria-label={`${item}を削除`}>
                          <X size={13} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>

      <div className="fr-nav">
        <button className={`fr-nav-btn ${tab === "cook" ? "active" : ""}`} onClick={() => setTab("cook")}>
          <ChefHat size={19} />
          作れる
          {canCook.length > 0 && <span className="fr-count-pill fr-mono">{canCook.length}</span>}
        </button>
        <button className={`fr-nav-btn ${tab === "recipes" ? "active" : ""}`} onClick={() => setTab("recipes")}>
          <BookMarked size={19} />
          レシピ
        </button>
        <button className={`fr-nav-btn ${tab === "fridge" ? "active" : ""}`} onClick={() => setTab("fridge")}>
          <Refrigerator size={19} />
          冷蔵庫
        </button>
      </div>
    </div>
  );
}
