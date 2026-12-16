/* ==========================================================================
   Jarvis AI - Gộp trí nhớ trùng lặp (js/rag/memory-dedup.js)

   Pure logic (không DOM, không IndexedDB, không gọi mạng) để dùng chung cho:
     - rag.js khi lưu trí nhớ mới (addMemoryItem) và nút "Gộp mục trùng"
     - test/memory-dedup.test.js

   Nguyên tắc chống gộp nhầm:
     1. Luôn kiểm tra mâu thuẫn trước: phủ định (thích/không thích/ghét),
        cặp từ đối lập (đá/nóng, ít/nhiều, sữa/đen...), số/năm khác nhau
        (sinh năm 1988 khác 1990). Có mâu thuẫn => KHÔNG gộp.
     2. Trùng chính xác hoặc chứa nhau sau khi bỏ dấu câu/khoảng trắng.
     3. Trùng ngữ nghĩa có bằng chứng từ khóa: cosine >= 0.80 VÀ độ phủ
        token nội dung >= 75% (bỏ từ nối/chủ ngữ/động từ sở thích chung,
        gộp biến thể chính tả như whisky/whiskey, cà phê/coffee/cafe).
     4. Cosine rất cao >= 0.92 nhưng vẫn bắt buộc có ít nhất 50% token nội
        dung chung để tránh gộp hai sở thích khác nhau cùng mẫu câu.
     5. Không có vector (dữ liệu cũ) hoặc vector thuộc shape lạ thì vẫn so
        từ khóa trước; vector đọc được từ `vector` hoặc `embedding` (mảng,
        typed array, {values:[...]}, object khóa số) mới dùng cosine.
     6. Không có vector thì chỉ gộp khi trùng từ khóa rất mạnh (độ phủ ở
        mức TOKEN_STRONG_OVERLAP) hoặc chứa nhau rõ ràng.

   Vì sao không dùng một ngưỡng cosine đơn độc? Các câu cùng mẫu
   "Người dùng thích uống X" có cosine khá cao dù X khác nhau; còn các cách
   diễn đạt cùng một sở thích (thêm "vào buổi tối", đổi chủ ngữ) thường rơi
   vào 0.80-0.92 - thấp hơn ngưỡng cũ 0.93 nên bị lưu trùng.
   ========================================================================== */

export const EMBEDDING_THRESHOLD = 0.8;
export const STRONG_EMBEDDING_THRESHOLD = 0.92;
export const TOKEN_STRONG_OVERLAP = 0.75;
export const MIN_TOKEN_OVERLAP = 0.5;
export const LEXICAL_CONTAINMENT_MIN_LENGTH = 12;
export const LEXICAL_ONLY_OVERLAP = 0.9;

// Từ nối/chủ ngữ/động từ sở thích chung - KHÔNG tính là nội dung đặc trưng.
const STOP_WORDS = new Set([
  'nguoi',
  'dung',
  'toi',
  'minh',
  'ban',
  'ho',
  'no',
  'thich',
  'yeu',
  'dam',
  'rat',
  'cuc',
  'kha',
  'hay',
  'thuong',
  'xuyen',
  'so',
  'thoi',
  'quen',
  'do',
  'ruou',
  'khong',
  'ko',
  'chua',
  'chang',
  'ghet',
  'dislike',
  'hate',
  'avoid',
  'never',
  'not',
  'uong',
  'an',
  'xem',
  'choi',
  'nghe',
  'di',
  'lam',
  'co',
  'la',
  'thi',
  'ma',
  'va',
  'voi',
  'cho',
  'cua',
  'cac',
  'nhung',
  'mot',
  'khi',
  'luc',
  'vao',
  'buoi',
  'sang',
  'trua',
  'chieu',
  'toi',
  'hang',
  'ngay',
  'moi',
  'nhat',
  'roi',
  'nhe',
  'nha',
  'a',
  'the',
  'is',
  'are',
  'was',
  'were',
  'of',
  'in',
  'on',
  'at',
  'to',
  'for',
  'with',
  'and',
  'or',
  'but',
  'i',
  'my',
  'me',
  'user',
  'likes',
  'like',
  'loves',
  'love',
  'enjoys',
  'enjoy',
  'prefers',
  'prefer',
  'drinks',
  'drink',
  'has',
  'have',
  'his',
  'her',
  'their',
  'they',
  'he',
  'she',
  'it',
  'this',
  'that',
]);

const NEGATIVE_WORDS = new Set([
  'khong',
  'ko',
  'chua',
  'chang',
  'ghet',
  'dislike',
  'hate',
  'avoid',
  'never',
  'not',
  'no',
]);

const CONFLICT_PAIRS = [
  ['da', 'nong'],
  ['nong', 'lanh'],
  ['it', 'nhieu'],
  ['sua', 'den'],
  ['chay', 'man'],
  ['nam', 'nu'],
  ['bat', 'tat'],
];

// Đơn vị số thường gặp (kể cả từ đã là stop-word như 'nguoi', 'nam').
// Chỉ coi hai số là mâu thuẫn khi chúng mang CÙNG đơn vị (và cùng vị trí
// trước/sau số), ví dụ "1 lít" vs "2 lít". Số với đơn vị khác nhau
// (2.5 lít vs 20 năm vs 2 thùng cho 5 người) là chi tiết khác thuộc tính,
// không phải mâu thuẫn.
const NUMBER_UNITS = new Set([
  'nam',
  'thang',
  'tuan',
  'ngay',
  'gio',
  'phut',
  'giay',
  'lit',
  'ml',
  'g',
  'kg',
  'thung',
  'chai',
  'lon',
  'coc',
  'ly',
  'cốc',
  'nguoi',
  'giot',
  'lan',
  'buoi',
  'tuoi',
  'phan',
  'phantram',
  'km',
  'm',
  'cm',
  'mm',
]);

const GENERIC_TITLES = new Set([
  'ghi nho',
  'ghi nho ca nhan',
  'thong tin ca nhan',
  'memory',
  'personal',
]);

// Biến thể chính tả thường gặp của cùng một thứ (không gộp hai món khác nhau).
const TOKEN_ALIASES = new Map([
  ['whiskey', 'whisky'],
  ['whiskeys', 'whisky'],
  ['whiskies', 'whisky'],
  ['wisky', 'whisky'],
  ['whiski', 'whisky'],
  ['coffee', 'caphe'],
  ['cafe', 'caphe'],
]);

// Từ nối/chủ ngữ/động từ sở thích chung - dùng khi GỘP NỘI DUNG để không làm
// mất chi tiết như "vào buổi tối", "cùng bạn bè", "uống", "ăn"...
const DETAIL_STOP_WORDS = new Set([
  'nguoi',
  'dung',
  'toi',
  'minh',
  'ban',
  'ho',
  'no',
  'thich',
  'yeu',
  'dam',
  'rat',
  'cuc',
  'kha',
  'ruou',
  'co',
  'la',
  'thi',
  'ma',
  'va',
  'voi',
  'cho',
  'cua',
  'cac',
  'nhung',
  'mot',
  'roi',
  'nhe',
  'nha',
  'a',
  'the',
  'is',
  'are',
  'was',
  'were',
  'of',
  'in',
  'on',
  'at',
  'to',
  'for',
  'with',
  'and',
  'or',
  'but',
  'i',
  'my',
  'me',
  'user',
  'likes',
  'like',
  'loves',
  'love',
  'enjoys',
  'enjoy',
  'prefers',
  'prefer',
  'drinks',
  'drink',
  'has',
  'have',
  'his',
  'her',
  'their',
  'they',
  'he',
  'she',
  'it',
  'this',
  'that',
]);

function canonicalTokens(tokens) {
  const merged = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === 'ca' && tokens[i + 1] === 'phe') {
      merged.push('caphe');
      i++;
      continue;
    }
    merged.push(TOKEN_ALIASES.get(t) || t);
  }
  return merged;
}

function tokenizeWithStopWords(text, stopSet) {
  const filtered = rawTokens(text).filter(
    t => (t.length >= 2 || /^\d+$/.test(t)) && !stopSet.has(t)
  );
  const seen = new Set();
  const out = [];
  canonicalTokens(filtered).forEach(t => {
    if (seen.has(t)) return;
    seen.add(t);
    out.push(t);
  });
  return out;
}

function detailTokens(text) {
  return tokenizeWithStopWords(text, DETAIL_STOP_WORDS);
}

export function normalizeText(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function rawTokens(text) {
  const norm = normalizeText(text);
  return norm ? norm.split(' ').filter(Boolean) : [];
}

export function contentTokens(text) {
  return tokenizeWithStopWords(text, STOP_WORDS);
}

function sharedTokenCount(a, b) {
  if (!a.length || !b.length) return 0;
  const setB = new Set(b);
  let count = 0;
  for (const t of a) {
    if (setB.has(t)) count++;
  }
  return count;
}

export function tokenContainment(aTokens, bTokens) {
  if (!aTokens.length || !bTokens.length) return 0;
  const shared = sharedTokenCount(aTokens, bTokens);
  return shared / Math.min(aTokens.length, bTokens.length);
}

function negativeMarkers(text) {
  const markers = new Set();
  const tokens = rawTokens(text);
  for (const t of tokens) {
    if (NEGATIVE_WORDS.has(t)) markers.add(t);
  }
  const norm = normalizeText(text);
  const phrase = norm.match(/\b(di ung|kieng|tranh xa)\b/);
  if (phrase) markers.add('phrase:' + phrase[1]);
  return markers;
}

function hasNegative(text) {
  return negativeMarkers(text).size > 0;
}

function extractNumbers(text) {
  const norm = normalizeText(text);
  const found = norm.match(/\d+(?:[.,]\d+)?/g);
  return found ? Array.from(new Set(found)) : [];
}

function extractNumberUnits(text) {
  const tokens = rawTokens(text);
  const map = new Map();
  for (let i = 0; i < tokens.length; i++) {
    if (!/^\d+(?:[.,]\d+)?$/.test(tokens[i])) continue;
    const val = tokens[i];
    let unitKey = null;
    const prev = i > 0 ? tokens[i - 1] : null;
    const next = i < tokens.length - 1 ? tokens[i + 1] : null;
    if (next && NUMBER_UNITS.has(next)) {
      unitKey = 'post:' + next;
    } else if (prev && NUMBER_UNITS.has(prev)) {
      unitKey = 'pre:' + prev;
    }
    if (!unitKey) continue;
    if (!map.has(unitKey)) map.set(unitKey, new Set());
    map.get(unitKey).add(val);
  }
  return map;
}

export function hasConflict(textA, textB) {
  const negA = negativeMarkers(textA);
  const negB = negativeMarkers(textB);
  if (negA.size > 0 !== negB.size > 0) return true;
  if (negA.size && negB.size) {
    let sharedNegative = false;
    negA.forEach(m => {
      if (negB.has(m)) sharedNegative = true;
    });
    if (!sharedNegative) return true;
  }

  const tokensA = new Set(rawTokens(textA));
  const tokensB = new Set(rawTokens(textB));
  for (const [x, y] of CONFLICT_PAIRS) {
    const aHasX = tokensA.has(x);
    const aHasY = tokensA.has(y);
    const bHasX = tokensB.has(x);
    const bHasY = tokensB.has(y);
    if ((aHasX && !aHasY && bHasY && !bHasX) || (aHasY && !aHasX && bHasX && !bHasY)) {
      return true;
    }
  }

  // Mâu thuẫn số: chỉ khi cùng đơn vị (và cùng vị trí trước/sau số) có giá trị
  // khác nhau. Số với đơn vị khác nhau là chi tiết khác thuộc tính, không chặn.
  const unitsA = extractNumberUnits(textA);
  const unitsB = extractNumberUnits(textB);
  for (const [key, valsA] of unitsA) {
    const valsB = unitsB.get(key);
    if (!valsB) continue;
    const hasDiff =
      Array.from(valsA).some(v => !valsB.has(v)) || Array.from(valsB).some(v => !valsA.has(v));
    if (hasDiff) return true;
  }
  return false;
}

function textOf(item) {
  if (typeof item === 'string') return item.trim();
  if (!item || typeof item !== 'object') return '';
  for (let i = 0; i < 3; i++) {
    const key = i === 0 ? 'text' : i === 1 ? 'content' : 'title';
    const v = item[key];
    if (v === undefined || v === null) continue;
    const s = String(v).trim();
    if (s) return s;
  }
  return '';
}

function isVectorView(raw) {
  return (
    typeof ArrayBuffer !== 'undefined' &&
    typeof ArrayBuffer.isView === 'function' &&
    ArrayBuffer.isView(raw)
  );
}

function coerceVector(raw) {
  if (!raw) return null;
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (trimmed.charAt(0) === '[') {
      try {
        return coerceVector(JSON.parse(trimmed));
      } catch (_) {
        return null;
      }
    }
    return null;
  }
  if (Array.isArray(raw) || isVectorView(raw)) {
    return raw.length ? raw : null;
  }
  if (typeof raw === 'object') {
    if (raw.values !== undefined) return coerceVector(raw.values);
    if (typeof raw.length === 'number' && raw.length > 0) return raw;
    const keys = Object.keys(raw);
    if (!keys.length) return null;
    let max = -1;
    for (let i = 0; i < keys.length; i++) {
      if (!/^(0|[1-9]\d*)$/.test(keys[i])) return null;
      const n = Number(keys[i]);
      if (n > max) max = n;
    }
    if (max + 1 !== keys.length || max > 100000) return null;
    const arr = new Array(keys.length);
    for (let i = 0; i < keys.length; i++) arr[i] = Number(raw[i]) || 0;
    return arr;
  }
  return null;
}

/**
 * Lấy vector từ bản ghi trí nhớ (hỗ trợ `vector` hoặc `embedding` kiểu cũ,
 * mảng thường, typed array, {values:[...]}, object khóa số sau JSON).
 */
export function extractVector(item, explicit) {
  const direct = coerceVector(explicit);
  if (direct) return direct;
  if (!item || typeof item !== 'object') return null;
  return coerceVector(item.vector) || coerceVector(item.embedding) || null;
}

export function vectorToArray(vec) {
  const v = coerceVector(vec);
  if (!v) return null;
  const out = new Array(v.length);
  for (let i = 0; i < v.length; i++) out[i] = Number(v[i]) || 0;
  return out;
}

function cosine(vecA, vecB) {
  if (!vecA || !vecB || typeof vecA.length !== 'number' || typeof vecB.length !== 'number') {
    return null;
  }
  if (!vecA.length || vecA.length !== vecB.length) return null;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    const x = Number(vecA[i]) || 0;
    const y = Number(vecB[i]) || 0;
    dot += x * y;
    normA += x * x;
    normB += y * y;
  }
  if (!normA || !normB) return null;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * So sánh 2 mẩu trí nhớ, trả về {duplicate, reason, cosine, tokenOverlap}.
 * Chỉ tính cosine khi đã có bằng chứng từ khóa chung để tiết kiệm CPU.
 */
export function compareMemories(a, b, opts) {
  const o = opts || {};
  if (!a || !b) return { duplicate: false, reason: 'empty', cosine: null, tokenOverlap: 0 };
  if (a.id && b.id && String(a.id) === String(b.id)) {
    return { duplicate: false, reason: 'same-id', cosine: null, tokenOverlap: 0 };
  }

  const textA = textOf(a);
  const textB = textOf(b);
  const normA = normalizeText(textA);
  const normB = normalizeText(textB);
  if (!normA || !normB) return { duplicate: false, reason: 'empty', cosine: null, tokenOverlap: 0 };

  if (hasConflict(textA, textB)) {
    return { duplicate: false, reason: 'conflict', cosine: null, tokenOverlap: 0 };
  }

  if (normA === normB) {
    return { duplicate: true, reason: 'exact', cosine: null, tokenOverlap: 1 };
  }

  const contentA = contentTokens(textA);
  const contentB = contentTokens(textB);
  const titleTokens = item => {
    if (!item || typeof item !== 'object') return [];
    const title = String(item.title || '').trim();
    if (!title) return [];
    const norm = normalizeText(title);
    if (!norm || GENERIC_TITLES.has(norm)) return [];
    return contentTokens(title);
  };
  const combinedA = contentA.concat(titleTokens(a).filter(t => contentA.indexOf(t) === -1));
  const combinedB = contentB.concat(titleTokens(b).filter(t => contentB.indexOf(t) === -1));
  const tokensA = combinedA;
  const tokensB = combinedB;
  const overlap = Math.max(
    tokenContainment(contentA, contentB),
    tokenContainment(combinedA, combinedB)
  );

  const vecA = extractVector(a, o.vectorA);
  const vecB = extractVector(b, o.vectorB);
  const cos = cosine(vecA, vecB);

  // Bằng chứng từ tiêu đề: hai tiêu đề chuẩn hoá giống hệt nhau là bằng chứng
  // mạnh khi nội dung của cả hai cùng chứa thực thể then chốt của tiêu đề.
  // (Ví dụ: "Sở thích uống rượu whisky" với nội dung đều nói về whisky.)
  // Chặn mâu thuẫn đã được kiểm tra ở trên, nên "thích" vs "không thích/ghét"
  // vẫn bị loại trước khi tới đây.
  const titleNormA = normalizeText(String((a && a.title) || ''));
  const titleNormB = normalizeText(String((b && b.title) || ''));
  const titleKeysA = titleTokens(a);
  const titleKeysB = titleTokens(b);
  const sharedTitleKeys = titleKeysA.filter(t => titleKeysB.indexOf(t) !== -1);
  // Bằng chứng từ tiêu đề: hai tiêu đề cùng chủ đề (chia sẻ thực thể then chốt,
  // ví dụ whisky/bia) và thực thể đó xuất hiện trong nội dung của cả hai.
  // Không yêu cầu tiêu đề giống hệt nhau; chỉ cần cùng thực thể then chốt.
  // Mâu thuẫn (thích/không thích, số cùng đơn vị) đã bị chặn ở trên.
  if (
    titleNormA &&
    titleNormB &&
    !GENERIC_TITLES.has(titleNormA) &&
    !GENERIC_TITLES.has(titleNormB) &&
    sharedTitleKeys.length > 0 &&
    sharedTitleKeys.some(t => contentA.includes(t) && contentB.includes(t))
  ) {
    return { duplicate: true, reason: 'title-entity', cosine: cos, tokenOverlap: overlap };
  }

  // Một câu chứa trọn câu kia (cùng nội dung, bản kia thêm chi tiết).
  if (
    Math.min(normA.length, normB.length) >= LEXICAL_CONTAINMENT_MIN_LENGTH &&
    (normA.includes(normB) || normB.includes(normA)) &&
    (overlap >= MIN_TOKEN_OVERLAP || !tokensA.length || !tokensB.length)
  ) {
    return { duplicate: true, reason: 'containment', cosine: cos, tokenOverlap: overlap };
  }

  if (!tokensA.length || !tokensB.length || overlap < MIN_TOKEN_OVERLAP) {
    return { duplicate: false, reason: 'distinct-tokens', cosine: cos, tokenOverlap: overlap };
  }

  if (overlap >= TOKEN_STRONG_OVERLAP) {
    if (cos === null) {
      if (Math.max(normA.length, normB.length) >= LEXICAL_CONTAINMENT_MIN_LENGTH) {
        return { duplicate: true, reason: 'lexical', cosine: null, tokenOverlap: overlap };
      }
    } else if (cos >= EMBEDDING_THRESHOLD) {
      return { duplicate: true, reason: 'lexical+semantic', cosine: cos, tokenOverlap: overlap };
    }
  }

  if (cos !== null && cos >= STRONG_EMBEDDING_THRESHOLD) {
    return { duplicate: true, reason: 'strong-semantic', cosine: cos, tokenOverlap: overlap };
  }

  return { duplicate: false, reason: 'below-threshold', cosine: cos, tokenOverlap: overlap };
}

function splitClauses(text) {
  return String(text || '')
    .split(/[.!?;•\n]+/)
    .map(s => s.trim())
    .filter(Boolean);
}

/**
 * Gộp nội dung nhiều mẩu trùng: giữ câu giàu chi tiết nhất làm gốc, chỉ nối
 * thêm mệnh đề có token nội dung mới (không lặp lại ý cũ).
 */
export function mergeMemoryTexts(texts) {
  const list = (Array.isArray(texts) ? texts : [texts])
    .map(t => String(t || '').trim())
    .filter(Boolean);
  if (!list.length) return '';
  if (list.length === 1) return list[0];

  let baseIdx = 0;
  for (let i = 1; i < list.length; i++) {
    if (list[i].length > list[baseIdx].length) baseIdx = i;
  }
  const base = list[baseIdx];
  const mergedTokens = new Set(detailTokens(base));
  let merged = base;
  const baseClauses = splitClauses(base);
  const existingClauses = baseClauses.map(c => ({
    words: c.split(/\s+/).filter(Boolean),
    norm: normalizeText(c),
  }));
  const normBase = normalizeText(base);
  const normSeen = new Set([normBase, ...existingClauses.map(c => c.norm)]);

  const sharedWordPrefix = (words, otherWords) => {
    const n = Math.min(words.length, otherWords.length);
    let count = 0;
    while (count < n) {
      const a = normalizeText(words[count]);
      const b = normalizeText(otherWords[count]);
      if (!a || a !== b) break;
      count++;
    }
    return count;
  };

  for (let i = 0; i < list.length; i++) {
    if (i === baseIdx) continue;
    const other = list[i];
    const otherTokens = detailTokens(other);
    const hasNewToken = otherTokens.some(t => !mergedTokens.has(t));
    if (!hasNewToken) continue;
    for (const clause of splitClauses(other)) {
      const normClause = normalizeText(clause);
      if (!normClause || normSeen.has(normClause) || normBase.includes(normClause)) continue;
      const clauseDetailTokens = detailTokens(clause);
      const clauseHasNew = clauseDetailTokens.some(t => !mergedTokens.has(t));
      if (!clauseHasNew) continue;
      let words = clause.split(/\s+/).filter(Boolean);
      // Cắt bỏ phần đầu trùng chủ ngữ/cụm từ đã có để tránh lặp cả câu.
      let bestPrefix = 0;
      for (const ex of existingClauses) {
        const p = sharedWordPrefix(words, ex.words);
        if (p > bestPrefix) bestPrefix = p;
      }
      if (bestPrefix >= 2 && bestPrefix < words.length) {
        const tail = words.slice(bestPrefix).join(' ');
        if (detailTokens(tail).some(t => !mergedTokens.has(t))) words = tail.split(/\s+/);
      }
      let addition = words.join(' ');
      if (!addition) continue;
      addition = addition.charAt(0).toUpperCase() + addition.slice(1);
      merged = merged.replace(/\s+$/, '') + (/[.!?]$/.test(merged.trim()) ? ' ' : '. ') + addition;
      normSeen.add(normClause);
      normSeen.add(normalizeText(addition));
      existingClauses.push({
        words: addition.split(/\s+/).filter(Boolean),
        norm: normalizeText(addition),
      });
      clauseDetailTokens.forEach(t => mergedTokens.add(t));
    }
  }
  return merged;
}

function chooseTitle(records, keeper) {
  let bestTitle = (keeper && keeper.title && String(keeper.title).trim()) || '';
  let bestScore = -1;
  for (const r of records) {
    const title = String((r && r.title) || '').trim();
    if (!title) continue;
    const norm = normalizeText(title);
    const generic = GENERIC_TITLES.has(norm);
    const score = (generic ? 0 : 10) + title.length + contentTokens(title).length * 4;
    if (score > bestScore) {
      bestScore = score;
      bestTitle = title;
    }
  }
  return bestTitle || 'Ghi nhớ cá nhân';
}

function chooseCategory(records, keeper) {
  const counts = new Map();
  for (const r of records) {
    const cat = r && r.category ? String(r.category) : '';
    if (!cat) continue;
    counts.set(cat, (counts.get(cat) || 0) + 1);
  }
  let nonPersonal = '';
  let nonPersonalCount = 0;
  counts.forEach((count, cat) => {
    if (cat === 'personal') return;
    if (count > nonPersonalCount) {
      nonPersonal = cat;
      nonPersonalCount = count;
    }
  });
  if (nonPersonal) return nonPersonal;
  if (keeper && keeper.category) return keeper.category;
  return 'personal';
}

function createdAtOf(item) {
  const n = Number(item && item.createdAt);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/**
 * Gộp một nhóm bản ghi trùng thành 1 bản ghi duy nhất.
 * Không gọi mạng và không đụng vector: caller tự quyết định reuse hay re-embed.
 * Trả về {item, keeperId, removedIds, changed, textChanged, titleChanged,
 *          categoryChanged, members}.
 */
export function mergeMemoryRecords(records, opts) {
  const o = opts || {};
  const list = (Array.isArray(records) ? records : [])
    .filter(r => r && typeof r === 'object')
    .slice()
    .sort((a, b) => {
      const ta = createdAtOf(a);
      const tb = createdAtOf(b);
      if (ta !== tb) return ta - tb;
      return String(a.id || '').localeCompare(String(b.id || ''));
    });
  if (!list.length) {
    return {
      item: null,
      keeperId: null,
      removedIds: [],
      changed: false,
      textChanged: false,
      titleChanged: false,
      categoryChanged: false,
      members: [],
    };
  }
  let keeper = list[0];
  if (o.keeperId != null) {
    const found = list.find(r => String(r.id) === String(o.keeperId));
    if (found) keeper = found;
  }
  const members = [keeper].concat(list.filter(r => r !== keeper));
  const texts = members.map(r => textOf(r)).filter(Boolean);
  const mergedText = mergeMemoryTexts(texts);
  const mergedTitle = o.title ? String(o.title).trim() : chooseTitle(members, keeper);
  const mergedCategory = o.category ? String(o.category) : chooseCategory(members, keeper);
  const createdTimes = members.map(createdAtOf).filter(t => t > 0);
  const createdAt = createdTimes.length ? Math.min(...createdTimes) : createdAtOf(keeper);
  const now = Number.isFinite(Number(o.now)) && Number(o.now) > 0 ? Number(o.now) : Date.now();

  const keeperText = textOf(keeper);
  const item = Object.assign({}, keeper, {
    id: keeper.id,
    type: keeper.type || 'memory',
    title: mergedTitle,
    text: mergedText,
    category: mergedCategory,
    createdAt,
    updatedAt: now,
  });
  // Dữ liệu cũ có bản ghi dùng trường `content` thay vì `text`: giữ đồng bộ để
  // không đọc lại nội dung cũ sau khi gộp.
  if (members.some(r => r && Object.prototype.hasOwnProperty.call(r, 'content'))) {
    item.content = mergedText;
  }

  const removedIds = members
    .filter(r => r !== keeper)
    .map(r => r.id)
    .filter(Boolean);

  return {
    item,
    keeperId: keeper.id,
    removedIds,
    changed:
      mergedText !== keeperText ||
      mergedTitle !== String(keeper.title || '').trim() ||
      mergedCategory !== String(keeper.category || ''),
    textChanged: mergedText !== keeperText,
    titleChanged: mergedTitle !== String(keeper.title || '').trim(),
    categoryChanged: mergedCategory !== String(keeper.category || ''),
    members,
  };
}

/**
 * Gom các bản ghi trùng thành cụm (mỗi cụm >= 2 phần tử).
 * So với đại diện cụm (bản cũ nhất) để giữ quan hệ trùng có tính bắc cầu an toàn
 * và độ phức tạp thấp với vài trăm mục.
 */
export function findDuplicateClusters(items, opts) {
  const list = (Array.isArray(items) ? items : [])
    .filter(it => it && typeof it === 'object' && textOf(it))
    .slice()
    .sort((a, b) => {
      const ta = createdAtOf(a);
      const tb = createdAtOf(b);
      if (ta !== tb) return ta - tb;
      return String(a.id || '').localeCompare(String(b.id || ''));
    });

  const clusters = [];
  for (const item of list) {
    let placed = false;
    for (const cluster of clusters) {
      const rep = cluster[0];
      const check = compareMemories(rep, item, opts);
      if (check.duplicate) {
        cluster.push(item);
        placed = true;
        break;
      }
    }
    if (!placed) clusters.push([item]);
  }
  return clusters.filter(c => c.length > 1);
}

const api = {
  EMBEDDING_THRESHOLD,
  STRONG_EMBEDDING_THRESHOLD,
  TOKEN_STRONG_OVERLAP,
  MIN_TOKEN_OVERLAP,
  LEXICAL_CONTAINMENT_MIN_LENGTH,
  LEXICAL_ONLY_OVERLAP,
  normalizeText,
  contentTokens,
  tokenContainment,
  hasConflict,
  extractVector,
  vectorToArray,
  compareMemories,
  mergeMemoryTexts,
  mergeMemoryRecords,
  findDuplicateClusters,
};

if (typeof window !== 'undefined') {
  window.JarvisMemoryDedup = api;
}

export default api;
