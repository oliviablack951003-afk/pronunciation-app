'use strict';

// ═══════════════════════════════════════════════════════════════════════════════
//  HEDGING DATA
// ═══════════════════════════════════════════════════════════════════════════════
const HEDGING_SITUATIONS = [
  {
    context: 'Workplace',
    scenario: 'Your colleague proposes using a new software tool that you think is too complicated.',
    informal: { phrase: "Hmm, I'm not sure — it seems like it might be more trouble than it's worth.", keys: ["I'm not sure",'seems like','might be'], tip: '💡 "Seems like" + "might" create double uncertainty — honest but not rude.' },
    semi:     { phrase: "That's an interesting idea, though I wonder if it might be a bit complex for what we need.", keys: ['I wonder if','might be','a bit'], tip: '💡 "I wonder if" is a classic hedge. Leading with a compliment softens the critique.' },
    formal:   { phrase: "While I can see the merit in this proposal, I would have some reservations about its implementation complexity.", keys: ['While I can see the merit','would have some reservations'], tip: '💡 Conditional "would have" and "reservations" (not "problems") create professional distance.' }
  },
  {
    context: 'Workplace',
    scenario: 'You need more time to finish a project — the deadline is too tight.',
    informal: { phrase: "Hey, any chance I could have a bit more time on this one?", keys: ['any chance','a bit more'], tip: '💡 "Any chance" is the most casual request opener — friendly and very low-pressure.' },
    semi:     { phrase: "I was wondering if there might be any flexibility with the deadline.", keys: ['I was wondering if','might be','any flexibility'], tip: '💡 Past continuous "I was wondering" is softer than "I wonder". "Flexibility" avoids saying "change".' },
    formal:   { phrase: "I would be grateful if it were possible to grant a brief extension, given the scope of the work involved.", keys: ['would be grateful','if it were possible','given the scope'], tip: '💡 Subjunctive "if it were" (not "if it is") is a signal of very high formality in English.' }
  },
  {
    context: 'Academic',
    scenario: 'A classmate asks for feedback on their essay, but it has several significant problems.',
    informal: { phrase: "It's pretty good overall, but I think there are maybe a few things you might want to tweak.", keys: ['pretty good','I think','maybe','a few','might want'], tip: '💡 Piling hedges ("maybe", "I think", "might") keeps the tone encouraging and honest.' },
    semi:     { phrase: "Overall it's a solid effort. There are one or two areas that could perhaps be developed a little further.", keys: ['solid effort','one or two','could perhaps','a little further'], tip: '💡 "One or two" downplays the number of issues. "A little further" softens the gap.' },
    formal:   { phrase: "The work demonstrates considerable effort. That said, certain sections might benefit from further elaboration and more rigorous analysis.", keys: ['That said','certain sections','might benefit from'], tip: '💡 "That said" pivots from praise to critique gracefully. "Certain sections" is deliberately vague.' }
  },
  {
    context: 'Social',
    scenario: "A friend invites you to a party you really don't want to attend.",
    informal: { phrase: "I'd love to, honestly, but I might have something on that night — I'll let you know!", keys: ["I'd love to",'might have something on',"I'll let you know"], tip: '💡 "I\'d love to" shows enthusiasm first. "Might have something on" is vague and uncommitted.' },
    semi:     { phrase: "Thanks so much for the invite! I'm afraid I may not be able to make it, but I'll definitely try.", keys: ["I'm afraid",'may not be able',"I'll definitely try"], tip: '💡 "I\'m afraid" is a polite way to signal disappointing news. "I\'ll definitely try" softens the refusal.' },
    formal:   { phrase: "Thank you for your kind invitation. Regrettably, I have a prior commitment that evening and fear I may be unable to attend.", keys: ['Regrettably','prior commitment','fear I may be unable'], tip: '💡 "Regrettably" conveys genuine regret. "Prior commitment" is refined and gives no awkward detail.' }
  },
  {
    context: 'Workplace',
    scenario: 'You notice your boss has made an error in a document they sent out.',
    informal: { phrase: "Hey, just so you know — I think there might be a small mistake on page two.", keys: ['just so you know','I think','might be','small mistake'], tip: '💡 "Just so you know" is a casual, non-accusatory opener for flagging a problem.' },
    semi:     { phrase: "I just wanted to bring something to your attention — there seems to be a small discrepancy on page two.", keys: ['just wanted to bring to your attention','seems to be','small discrepancy'], tip: '💡 "Seems to be" avoids flatly stating it IS a mistake. "Discrepancy" is softer than "error".' },
    formal:   { phrase: "I beg to draw your attention to what appears to be a minor inconsistency in the figures on page two.", keys: ['I beg to draw your attention','what appears to be','minor inconsistency'], tip: '💡 "What appears to be" is highly tentative. "Inconsistency" is far softer than "error" or "mistake".' }
  },
  {
    context: 'Workplace',
    scenario: 'You want to suggest a different approach to a problem in a team meeting.',
    informal: { phrase: "What if we maybe tried it a slightly different way? Just a thought.", keys: ['What if','maybe','slightly different','Just a thought'], tip: '💡 "What if" + "Just a thought" frame the idea as low-stakes and open to rejection.' },
    semi:     { phrase: "Would it perhaps be worth considering an alternative approach here?", keys: ['Would it perhaps be worth','considering','alternative approach'], tip: '💡 Turning the suggestion into a question reduces directness and invites collaborative discussion.' },
    formal:   { phrase: "It may be worth exploring whether an alternative methodology might yield more effective results in this instance.", keys: ['It may be worth exploring whether','might yield'], tip: '💡 Double hedging ("may be worth"… "might yield") signals extreme tentativeness — very academic.' }
  },
  {
    context: 'Workplace',
    scenario: 'You must tell a colleague that their project proposal was not approved.',
    informal: { phrase: "So... I've got a bit of bad news. They didn't go for it this time, unfortunately.", keys: ['a bit of','this time','unfortunately'], tip: '💡 "A bit of bad news" softens the blow. "This time" implies there could be another chance.' },
    semi:     { phrase: "I'm afraid the proposal wasn't approved on this occasion. I'm sorry to be the bearer of bad news.", keys: ["I'm afraid","wasn't approved",'on this occasion'], tip: '💡 "I\'m afraid" is the standard polite way to lead into bad news. "On this occasion" sounds less final.' },
    formal:   { phrase: "Regrettably, I must inform you that the proposal was unsuccessful on this occasion. I wish to acknowledge the considerable effort you invested.", keys: ['Regrettably','unsuccessful on this occasion','wish to acknowledge'], tip: '💡 "Unsuccessful" is much softer than "rejected". Acknowledging their effort shows empathy.' }
  },
  {
    context: 'Academic',
    scenario: 'You disagree with a point a lecturer or classmate makes in a seminar.',
    informal: { phrase: "Yeah, but don't you think there's maybe another way to look at it?", keys: ["don't you think",'maybe','another way to look at it'], tip: '💡 Turning your disagreement into a question makes it feel like an invitation, not a challenge.' },
    semi:     { phrase: "That's a valid point, though I tend to think there may be other factors worth considering.", keys: ["That's a valid point",'I tend to think','may be','worth considering'], tip: '💡 "I tend to think" is more hedged than "I think" — it suggests a leaning rather than a firm position.' },
    formal:   { phrase: "While that perspective has considerable merit, one could argue that there are additional variables that warrant further examination.", keys: ['While that perspective has considerable merit','one could argue','warrant further examination'], tip: '💡 "One could argue" completely depersonalises the disagreement. Very common in academic writing.' }
  },
  {
    context: 'Social',
    scenario: 'Your friend asks if you will definitely come to their event next month.',
    informal: { phrase: "Hopefully! I mean, I think so — I'm just not 100% sure yet.", keys: ['Hopefully','I think so','not 100% sure'], tip: '💡 Stacking hedges ("hopefully", "I think", "not 100%") shows genuine uncertainty in a warm way.' },
    semi:     { phrase: "I believe so — I just need to check a few things and I'll confirm with you soon.", keys: ['I believe so','I just need to check','confirm'], tip: '💡 "I believe so" is slightly more formal than "I think so". "Confirm" sounds responsible.' },
    formal:   { phrase: "I would anticipate being able to attend, though this is subject to confirmation of my prior engagements.", keys: ['would anticipate','subject to confirmation','prior engagements'], tip: '💡 "Subject to confirmation" is standard business language. "Prior engagements" is very refined.' }
  },
  {
    context: 'Workplace',
    scenario: 'You need to ask a very busy colleague to help you with your workload.',
    informal: { phrase: "Any chance you could give me a hand with this? No worries if not!", keys: ['Any chance','give me a hand','No worries if not'], tip: '💡 "Any chance" + "No worries if not" make the request feel completely optional and low-pressure.' },
    semi:     { phrase: "I was wondering if you might possibly be able to spare some time to help me out with this.", keys: ['I was wondering if','might possibly be able to','spare some time'], tip: '💡 Stacking "might", "possibly", "be able to" creates maximum politeness for a request.' },
    formal:   { phrase: "I would be most grateful if you could find the time to assist me with this matter at your earliest convenience.", keys: ['would be most grateful','if you could find the time','at your earliest convenience'], tip: '💡 "Most grateful" is stronger than "grateful" alone. "At your earliest convenience" is a standard formal phrase.' }
  }
];

const REGISTER_META = {
  informal: { label: 'Informal',    badge: 'badge-informal', card: 'reg-informal', context: 'With friends & close colleagues' },
  semi:     { label: 'Semi-formal', badge: 'badge-semi',     card: 'reg-semi',     context: 'With colleagues & managers' },
  formal:   { label: 'Formal',      badge: 'badge-formal',   card: 'reg-formal',   context: 'With clients, professors & officials' }
};

// ═══════════════════════════════════════════════════════════════════════════════
//  STORAGE
// ═══════════════════════════════════════════════════════════════════════════════
const STORAGE_KEY = 'eng_practice_v1';

function saveSession(s) {
  const all = loadSessions();
  all.push({ ...s, id: Date.now(), date: new Date().toISOString() });
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(all.slice(-300))); } catch {}
}
function loadSessions() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
}
function getWeekSessions() {
  const cut = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return loadSessions().filter(s => s.id > cut);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════════════════════════════════
let audioCtx          = null;
let nativeChannelData = null;
let userChannelData   = null;
let currentAudioUrl   = null;
let currentWord       = '';
let mediaRecorder     = null;
let recordChunks      = [];
let userBlobUrl       = null;
let nativeSourceNode  = null;
let wordSR            = null;   // SpeechRecognition controller for word lookup

let sitIndex          = 0;
let selectedHedge     = null;   // { phrase, keys, register, regLabel, situation }
let hMediaRecorder    = null;
let hRecordChunks     = [];
let hBlobUrl          = null;
let hedgeSR           = null;   // SpeechRecognition controller for hedging

// ═══════════════════════════════════════════════════════════════════════════════
//  DOM REFS
// ═══════════════════════════════════════════════════════════════════════════════
const wordInput       = document.getElementById('wordInput');
const lookupBtn       = document.getElementById('lookupBtn');
const errorMsg        = document.getElementById('errorMsg');
const resultArea      = document.getElementById('resultArea');
const wordDisplay     = document.getElementById('wordDisplay');
const posTag          = document.getElementById('posTag');
const ipaBlock        = document.getElementById('ipaBlock');
const playNativeBtn   = document.getElementById('playNativeBtn');
const noAudioHint     = document.getElementById('noAudioHint');
const nativeAudio     = document.getElementById('nativeAudio');
const nativeCanvas    = document.getElementById('nativeCanvas');
const nativeHint      = document.getElementById('nativeHint');
const recordBtn       = document.getElementById('recordBtn');
const stopBtn         = document.getElementById('stopBtn');
const playUserBtn     = document.getElementById('playUserBtn');
const userAudio       = document.getElementById('userAudio');
const userCanvas      = document.getElementById('userCanvas');
const userHint        = document.getElementById('userHint');
const compareCard     = document.getElementById('compareCard');
const cmpNativeCanvas = document.getElementById('cmpNativeCanvas');
const cmpUserCanvas   = document.getElementById('cmpUserCanvas');
const defsBody        = document.getElementById('defsBody');
const wordFeedback    = document.getElementById('wordFeedback');

const prevSit             = document.getElementById('prevSit');
const nextSit             = document.getElementById('nextSit');
const sitCounter          = document.getElementById('sitCounter');
const sitContextTag       = document.getElementById('sitContextTag');
const sitScenario         = document.getElementById('sitScenario');
const registerGrid        = document.getElementById('registerGrid');
const selectedPhraseDisp  = document.getElementById('selectedPhraseDisplay');
const practiceHint        = document.getElementById('practiceHint');
const hRecordBtn          = document.getElementById('hRecordBtn');
const hStopBtn            = document.getElementById('hStopBtn');
const hPlayBtn            = document.getElementById('hPlayBtn');
const hAudio              = document.getElementById('hAudio');
const hCanvas             = document.getElementById('hCanvas');
const hHint               = document.getElementById('hHint');
const hErrorMsg           = document.getElementById('hErrorMsg');
const hedgeFeedback       = document.getElementById('hedgeFeedback');

const noticeBar    = document.getElementById('noticeBar');
const noticeDismiss = document.getElementById('noticeDismiss');

// ═══════════════════════════════════════════════════════════════════════════════
//  SPEECH RECOGNITION CONTROLLER
// ═══════════════════════════════════════════════════════════════════════════════
function createSRCtrl() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return { available: false, start() {}, stop() {}, transcript: () => Promise.resolve('') };

  let recognition = null, finalText = '', settled = false, resolve = null;
  const promise = new Promise(r => { resolve = r; });

  return {
    available: true,
    start() {
      recognition = new SR();
      recognition.lang = 'en-US'; recognition.continuous = true; recognition.interimResults = false;
      recognition.onresult = e => {
        for (let i = e.resultIndex; i < e.results.length; i++) {
          if (e.results[i].isFinal) finalText += ' ' + e.results[i][0].transcript;
        }
      };
      recognition.onend  = () => { if (!settled) { settled = true; resolve(finalText.trim()); } };
      recognition.onerror = () => {};
      try { recognition.start(); } catch {}
    },
    stop() {
      try { recognition?.stop(); } catch {}
      setTimeout(() => { if (!settled) { settled = true; resolve(finalText.trim()); } }, 1500);
    },
    transcript: () => promise
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
//  SCORING HELPERS
// ═══════════════════════════════════════════════════════════════════════════════
function normalise(s) {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
}

function levenshtein(a, b) {
  if (!a.length) return b.length; if (!b.length) return a.length;
  const dp = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => i || j));
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
  return dp[a.length][b.length];
}

function comparePhrase(spoken, target) {
  if (!spoken || !spoken.trim()) return { score: 0, words: [], spokenText: '', noSpeech: true };
  const spokenWords = normalise(spoken).split(' ').filter(Boolean);
  const targetWords = normalise(target).split(' ').filter(Boolean);
  const words = targetWords.map(tw => {
    const found = spokenWords.some(sw => sw === tw || (tw.length > 3 && levenshtein(sw, tw) <= 2));
    return { word: tw, correct: found };
  });
  const score = targetWords.length ? Math.round(words.filter(w => w.correct).length / targetWords.length * 100) : 0;
  return { score, words, spokenText: spoken, noSpeech: false };
}

function scoreInfo(score) {
  if (score >= 90) return { cls: 'excellent', emoji: '🌟', label: 'Excellent!',   msg: 'Outstanding — your pronunciation is very clear!' };
  if (score >= 75) return { cls: 'great',     emoji: '⭐', label: 'Great job!',    msg: 'Very good — keep practising to reach 90%+.' };
  if (score >= 60) return { cls: 'ok',        emoji: '👍', label: 'Good effort!',  msg: 'Getting there! Listen once more, then record again.' };
  if (score >= 40) return { cls: 'low',       emoji: '💪', label: 'Keep going!',   msg: 'Slow down and focus on each syllable one at a time.' };
  return              { cls: 'low',           emoji: '🔄', label: 'Try again!',    msg: 'Listen carefully to the native audio, then have another go.' };
}

// ═══════════════════════════════════════════════════════════════════════════════
//  FEEDBACK RENDERERS
// ═══════════════════════════════════════════════════════════════════════════════
function renderWordFeedback(comparison) {
  const info = scoreInfo(comparison.score);
  let html = `
    <div class="feedback-header">
      <div>
        <h3 class="feedback-title">📊 Pronunciation Feedback</h3>
        <p class="score-label ${info.cls}">${info.emoji} ${info.label}</p>
      </div>
      <div class="score-ring ${info.cls}">
        <span class="score-num">${comparison.noSpeech ? '?' : comparison.score}</span>
        <span class="score-pct">${comparison.noSpeech ? '' : '%'}</span>
      </div>
    </div>
    <div class="score-bar-wrap"><div class="score-bar ${info.cls}" style="width:${comparison.score}%"></div></div>`;

  if (comparison.noSpeech) {
    html += `<p class="fb-note">⚠️ No speech was detected. Make sure your microphone is on and try again.</p>`;
  } else {
    html += `<div class="transcript-row"><span class="tr-label">You said:</span><span class="tr-text">"${escHtml(comparison.spokenText)}"</span></div>
             <div class="transcript-row"><span class="tr-label">Target:</span><span class="tr-text">"${escHtml(currentWord)}"</span></div>`;
    if (comparison.words.length > 1) {
      html += `<p class="fb-sub-title">Word accuracy</p><div class="word-chips">` +
        comparison.words.map(w => `<span class="word-chip ${w.correct ? 'ok' : 'miss'}">${escHtml(w.word)}</span>`).join('') +
        `</div>`;
    }
  }
  html += `<p class="fb-tip-msg">${escHtml(info.msg)}</p>`;

  wordFeedback.innerHTML = html;
  wordFeedback.hidden = false;
  setTimeout(() => wordFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

function renderHedgeFeedback(comparison) {
  const info = scoreInfo(comparison.score);
  let html = `
    <div class="feedback-header">
      <div>
        <h3 class="feedback-title">📊 Phrase Feedback</h3>
        <p class="score-label ${info.cls}">${info.emoji} ${info.label}</p>
      </div>
      <div class="score-ring ${info.cls}">
        <span class="score-num">${comparison.noSpeech ? '?' : comparison.score}</span>
        <span class="score-pct">${comparison.noSpeech ? '' : '%'}</span>
      </div>
    </div>
    <div class="score-bar-wrap"><div class="score-bar ${info.cls}" style="width:${comparison.score}%"></div></div>`;

  if (comparison.noSpeech) {
    html += `<p class="fb-note">⚠️ No speech detected. Make sure your microphone is on and try again.</p>`;
  } else {
    html += `<div class="transcript-row"><span class="tr-label">You said:</span><span class="tr-text">"${escHtml(comparison.spokenText)}"</span></div>`;
    html += `<p class="fb-sub-title">Word by word</p><div class="word-chips">` +
      comparison.words.map(w => `<span class="word-chip ${w.correct ? 'ok' : 'miss'}">${escHtml(w.word)}</span>`).join('') +
      `</div>`;

    if (selectedHedge) {
      // Check which key hedge phrases were missed
      const missedKeys = selectedHedge.keys.filter(k => {
        const kNorm = normalise(k).split(' ');
        return !kNorm.every(kw => comparison.words.some(w => w.correct && (w.word === kw || levenshtein(w.word, kw) <= 1)));
      });
      if (missedKeys.length === 0 && comparison.score >= 70) {
        html += `<div class="hedge-good">✅ Great hedging phrases used! The key words were all there.</div>`;
      } else if (missedKeys.length) {
        html += `<div class="hedge-missed">⚠️ <strong>Key phrases to include:</strong> "${missedKeys.map(escHtml).join('", "')}"</div>`;
      }
    }
  }
  html += `<p class="fb-tip-msg">${escHtml(info.msg)}</p>`;

  hedgeFeedback.innerHTML = html;
  hedgeFeedback.hidden = false;
  setTimeout(() => hedgeFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  CANVAS & AUDIO UTILITIES
// ═══════════════════════════════════════════════════════════════════════════════
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  canvas.width  = Math.round(rect.width  * dpr);
  canvas.height = Math.round(rect.height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, w: rect.width, h: rect.height };
}

function drawWaveform(canvas, channelData, color) {
  const s = setupCanvas(canvas); if (!s) return;
  const { ctx, w, h } = s;
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#e5e7eb'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, h/2); ctx.lineTo(w, h/2); ctx.stroke();
  const step = Math.max(1, Math.floor(channelData.length / w)), mid = h / 2;
  ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.beginPath();
  for (let x = 0; x < w; x++) {
    let hi = 0, lo = 0;
    for (let j = x * step, e = Math.min(j + step, channelData.length); j < e; j++) {
      if (channelData[j] > hi) hi = channelData[j];
      if (channelData[j] < lo) lo = channelData[j];
    }
    ctx.moveTo(x+.5, mid - hi*mid*.92); ctx.lineTo(x+.5, mid - lo*mid*.92);
  }
  ctx.stroke();
}

function clearCanvas(c) { c.getContext('2d').clearRect(0, 0, c.width, c.height); }
function escHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
async function decodeBlob(blob) { const a = getAudioCtx(); return a.decodeAudioData(await blob.arrayBuffer()); }

// ═══════════════════════════════════════════════════════════════════════════════
//  IPA PARSER
// ═══════════════════════════════════════════════════════════════════════════════
function parseIPA(raw) {
  const clean = raw.replace(/^[\\/\[\]\s]+|[\\/\[\]\s]+$/g, '');
  if (!clean) return [{ text: raw, stress: 'none' }];
  const segs = []; let i = 0;
  while (i < clean.length) {
    const ch = clean[i];
    if (ch === 'ˈ' || ch === 'ˌ') {
      const stress = ch === 'ˈ' ? 'primary' : 'secondary';
      let j = i + 1;
      while (j < clean.length && clean[j] !== 'ˈ' && clean[j] !== 'ˌ') j++;
      segs.push({ text: ch + clean.slice(i+1, j), stress }); i = j;
    } else {
      let j = i;
      while (j < clean.length && clean[j] !== 'ˈ' && clean[j] !== 'ˌ') j++;
      if (j > i) segs.push({ text: clean.slice(i, j), stress: 'none' }); i = j;
    }
  }
  return segs.length ? segs : [{ text: clean, stress: 'none' }];
}
function ipaToHtml(raw) {
  return parseIPA(raw).map(({text, stress}) =>
    `<span class="${stress !== 'none' ? `syllable ${stress}` : 'syllable'}">${escHtml(text)}</span>`
  ).join('');
}

// ═══════════════════════════════════════════════════════════════════════════════
//  FREE DICTIONARY API + RENDER
// ═══════════════════════════════════════════════════════════════════════════════
async function lookupWord(word) {
  const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
  if (res.status === 404) throw new Error(`"${escHtml(word)}" was not found — check the spelling.`);
  if (!res.ok) throw new Error(`API error (${res.status}). Please try again.`);
  return res.json();
}

function renderWord(entries) {
  const entry = entries[0];
  currentWord = entry.word;
  wordDisplay.textContent = entry.word;
  const firstPos = entry.meanings?.[0]?.partOfSpeech ?? '';
  posTag.textContent = firstPos; posTag.hidden = !firstPos;

  const seen = new Set(), phonetics = [];
  for (const e of entries) for (const p of (e.phonetics || []))
    if (p.text && !seen.has(p.text)) { seen.add(p.text); phonetics.push(p); }
  ipaBlock.innerHTML = phonetics.length
    ? phonetics.slice(0,3).map((p, idx) => {
        const lbl = phonetics.length > 1 ? `<span class="dialect-tag">${['US','UK','AU'][idx]??''}</span>` : '';
        return `<div class="ipa-entry">${lbl}<span class="ipa-text">${ipaToHtml(p.text)}</span></div>`;
      }).join('')
    : '<span class="audio-hint">No phonetic data available</span>';

  let audioUrl = null;
  outer: for (const e of entries) for (const p of (e.phonetics||[])) if (p.audio) { audioUrl = p.audio; break outer; }
  currentAudioUrl = audioUrl;
  playNativeBtn.disabled = !audioUrl; noAudioHint.hidden = !!audioUrl;
  wordFeedback.hidden = true;
  resetRecording();
  if (audioUrl) loadNativeWaveform(audioUrl);
  renderDefinitions(entries);
  resultArea.hidden = false;
}

function renderDefinitions(entries) {
  const groups = [];
  for (const e of entries) { for (const m of (e.meanings||[])) { groups.push(m); if (groups.length>=5) break; } if (groups.length>=5) break; }
  defsBody.className = 'defs-body';
  defsBody.innerHTML = groups.map(m => {
    const items = m.definitions.slice(0,3).map(d =>
      `<li>${escHtml(d.definition)}${d.example?`<p class="def-example">"${escHtml(d.example)}"</p>`:''}</li>`
    ).join('');
    return `<div class="def-group"><h4>${escHtml(m.partOfSpeech)}</h4><ol class="def-list">${items}</ol></div>`;
  }).join('');
}

// ═══════════════════════════════════════════════════════════════════════════════
//  NATIVE WAVEFORM
// ═══════════════════════════════════════════════════════════════════════════════
async function loadNativeWaveform(url) {
  nativeHint.textContent = 'Loading waveform…'; nativeHint.classList.remove('hidden');
  nativeChannelData = null;
  try {
    const res = await fetch(url); if (!res.ok) throw new Error();
    const buf = await getAudioCtx().decodeAudioData(await res.arrayBuffer());
    nativeChannelData = buf.getChannelData(0);
    drawWaveform(nativeCanvas, nativeChannelData, '#4f46e5');
    nativeHint.classList.add('hidden'); checkComparison();
  } catch { nativeHint.textContent = 'Play to see waveform'; nativeHint.classList.remove('hidden'); }
}

playNativeBtn.addEventListener('click', () => {
  if (!currentAudioUrl) return;
  getAudioCtx(); nativeAudio.src = currentAudioUrl; nativeAudio.play().catch(()=>{});
});
nativeAudio.addEventListener('playing', () => {
  playNativeBtn.classList.add('playing'); playNativeBtn.textContent = '◼ Playing…';
  if (!nativeChannelData) startLiveViz();
});
nativeAudio.addEventListener('ended', stopPlayState);
nativeAudio.addEventListener('pause', stopPlayState);
function stopPlayState() { playNativeBtn.classList.remove('playing'); playNativeBtn.textContent = '▶ Play'; }

function startLiveViz() {
  const actx = getAudioCtx();
  if (!nativeSourceNode) { nativeSourceNode = actx.createMediaElementSource(nativeAudio); nativeSourceNode.connect(actx.destination); }
  const an = actx.createAnalyser(); an.fftSize = 1024;
  nativeSourceNode.connect(an);
  const data = new Float32Array(an.fftSize);
  const setup = setupCanvas(nativeCanvas); if (!setup) { nativeSourceNode.disconnect(an); return; }
  const { ctx: c, w, h } = setup; const mid = h/2; let rafId;
  function frame() {
    an.getFloatTimeDomainData(data);
    c.fillStyle = '#f8fafc'; c.fillRect(0,0,w,h);
    c.strokeStyle = '#4f46e5'; c.lineWidth = 1.5; c.beginPath();
    data.forEach((v,i) => { const x = i*w/data.length, y = mid+v*mid*.9; i===0?c.moveTo(x,y):c.lineTo(x,y); });
    c.stroke(); nativeHint.classList.add('hidden');
    if (!nativeAudio.paused && !nativeAudio.ended) rafId = requestAnimationFrame(frame);
    else { cancelAnimationFrame(rafId); nativeSourceNode.disconnect(an); }
  }
  requestAnimationFrame(frame);
}

// ═══════════════════════════════════════════════════════════════════════════════
//  WORD LOOKUP RECORDING
// ═══════════════════════════════════════════════════════════════════════════════
function resetRecording() {
  if (mediaRecorder?.state !== 'inactive') { mediaRecorder?.stop(); mediaRecorder?.stream?.getTracks().forEach(t=>t.stop()); }
  mediaRecorder = null; recordChunks = []; userChannelData = null;
  if (userBlobUrl) { URL.revokeObjectURL(userBlobUrl); userBlobUrl = null; }
  recordBtn.disabled = false; recordBtn.classList.remove('recording'); recordBtn.textContent = '⏺ Record';
  stopBtn.disabled = true; playUserBtn.disabled = true;
  userHint.textContent = 'Record yourself to see your waveform'; userHint.classList.remove('hidden');
  compareCard.hidden = true;
  clearCanvas(userCanvas); clearCanvas(cmpNativeCanvas); clearCanvas(cmpUserCanvas);
  nativeSourceNode = null;
}

recordBtn.addEventListener('click', () => {
  wordSR = createSRCtrl();
  startMicRec({
    mrRef: v => mediaRecorder = v, chunksRef: v => recordChunks = v, onStop: handleWordStop,
    onStart() {
      wordSR.start();
      recordBtn.disabled = true; recordBtn.classList.add('recording'); recordBtn.textContent = '⏺ Recording…';
      stopBtn.disabled = false; playUserBtn.disabled = true;
      userHint.textContent = 'Recording…'; userHint.classList.remove('hidden');
      wordFeedback.hidden = true;
    },
    onError(msg) { showErr(errorMsg, msg); wordSR = null; }
  });
});

stopBtn.addEventListener('click', () => {
  if (mediaRecorder?.state !== 'inactive') { mediaRecorder.stop(); mediaRecorder.stream.getTracks().forEach(t=>t.stop()); }
  wordSR?.stop();
  stopBtn.disabled = true; recordBtn.disabled = false;
  recordBtn.classList.remove('recording'); recordBtn.textContent = '⏺ Record again';
});

async function handleWordStop() {
  const blob = new Blob(recordChunks, { type: mediaRecorder.mimeType });
  userBlobUrl = URL.createObjectURL(blob); userAudio.src = userBlobUrl; playUserBtn.disabled = false;
  userHint.textContent = 'Decoding waveform…'; userHint.classList.remove('hidden');
  try {
    const buf = await decodeBlob(blob);
    userChannelData = buf.getChannelData(0);
    drawWaveform(userCanvas, userChannelData, '#d97706');
    userHint.classList.add('hidden'); checkComparison();
  } catch { userHint.textContent = 'Could not decode recording for waveform'; }

  if (currentWord && wordSR) {
    const transcript = await wordSR.transcript();
    const cmp = comparePhrase(transcript, currentWord);
    renderWordFeedback(cmp);
    saveSession({ type: 'word', target: currentWord, score: cmp.score, spokenText: cmp.spokenText });
  }
}

playUserBtn.addEventListener('click', () => { if (userBlobUrl) { userAudio.src = userBlobUrl; userAudio.play().catch(()=>{}); } });

function checkComparison() {
  if (!nativeChannelData || !userChannelData) return;
  compareCard.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    drawWaveform(cmpNativeCanvas, nativeChannelData, '#4f46e5');
    drawWaveform(cmpUserCanvas, userChannelData, '#d97706');
  }));
}

// ═══════════════════════════════════════════════════════════════════════════════
//  SHARED MIC HELPER
// ═══════════════════════════════════════════════════════════════════════════════
async function startMicRec({ mrRef, chunksRef, onStop, onStart, onError }) {
  try {
    getAudioCtx();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = []; chunksRef(chunks);
    const mr = new MediaRecorder(stream); mrRef(mr);
    mr.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };
    mr.onstop = onStop; mr.start(); onStart();
  } catch (err) {
    const m = { NotAllowedError:'Microphone access was denied. Please allow it and try again.', NotFoundError:'No microphone found on this device.', SecurityError:'Microphone blocked (likely file:// in Chrome). Try Firefox or a local server.' };
    onError(m[err.name] ?? `Microphone error: ${err.message}`);
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
//  SEARCH
// ═══════════════════════════════════════════════════════════════════════════════
async function handleSearch() {
  const word = wordInput.value.trim(); if (!word) { wordInput.focus(); return; }
  clearErr(errorMsg); lookupBtn.classList.add('loading'); lookupBtn.disabled = true;
  try { renderWord(await lookupWord(word)); }
  catch (err) { showErr(errorMsg, err.message); resultArea.hidden = true; }
  finally { lookupBtn.classList.remove('loading'); lookupBtn.disabled = false; wordInput.focus(); }
}
lookupBtn.addEventListener('click', handleSearch);
wordInput.addEventListener('keydown', e => { if (e.key === 'Enter') handleSearch(); });

// ═══════════════════════════════════════════════════════════════════════════════
//  HEDGING — situation render
// ═══════════════════════════════════════════════════════════════════════════════
function highlightHedges(phrase, keys) {
  let html = escHtml(phrase);
  for (const k of keys) {
    const safe = escHtml(k).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    html = html.replace(new RegExp(safe,'gi'), m => `<mark class="hm">${m}</mark>`);
  }
  return html;
}

function renderSituation() {
  const sit = HEDGING_SITUATIONS[sitIndex];
  sitCounter.textContent = `${sitIndex+1} / ${HEDGING_SITUATIONS.length}`;
  sitContextTag.textContent = sit.context;
  sitScenario.textContent   = sit.scenario;
  prevSit.disabled = sitIndex === 0;
  nextSit.disabled = sitIndex === HEDGING_SITUATIONS.length - 1;
  selectedHedge = null; updateSelectedUI();

  registerGrid.innerHTML = ['informal','semi','formal'].map(reg => {
    const d = sit[reg], meta = REGISTER_META[reg];
    return `<div class="reg-card ${meta.card}" id="regCard-${reg}">
      <div class="reg-header">
        <span class="reg-badge ${meta.badge}">${meta.label}</span>
        <span class="reg-context">${meta.context}</span>
      </div>
      <p class="reg-phrase">"${highlightHedges(d.phrase, d.keys)}"</p>
      <p class="reg-tip">${escHtml(d.tip)}</p>
      <div class="reg-actions">
        <button class="btn-listen" data-phrase="${escHtml(d.phrase)}">&#9654; Listen</button>
        <button class="btn-select-phrase" data-phrase="${escHtml(d.phrase)}" data-reg="${reg}"
                data-keys="${escHtml(JSON.stringify(d.keys))}" data-label="${escHtml(meta.label)}">
          📌 Practice this
        </button>
      </div>
    </div>`;
  }).join('');

  registerGrid.querySelectorAll('.btn-listen').forEach(b =>
    b.addEventListener('click', () => speakPhrase(b.dataset.phrase, b))
  );
  registerGrid.querySelectorAll('.btn-select-phrase').forEach(b =>
    b.addEventListener('click', () => {
      selectedHedge = { phrase: b.dataset.phrase, register: b.dataset.reg, regLabel: b.dataset.label, keys: JSON.parse(b.dataset.keys), situation: sit.scenario };
      registerGrid.querySelectorAll('.reg-card').forEach(c => c.classList.remove('selected'));
      document.getElementById(`regCard-${b.dataset.reg}`).classList.add('selected');
      updateSelectedUI();
      document.querySelector('.practice-card').scrollIntoView({ behavior:'smooth', block:'nearest' });
    })
  );
}

function updateSelectedUI() {
  if (selectedHedge) {
    selectedPhraseDisp.innerHTML = `
      <div class="selected-phrase-box">
        <span class="reg-badge badge-${selectedHedge.register}">${escHtml(selectedHedge.regLabel)}</span>
        <p class="selected-phrase-text">"${escHtml(selectedHedge.phrase)}"</p>
      </div>`;
    selectedPhraseDisp.hidden = false;
    practiceHint.hidden = true;
  } else {
    selectedPhraseDisp.innerHTML = ''; selectedPhraseDisp.hidden = true; practiceHint.hidden = false;
  }
}

prevSit.addEventListener('click', () => { if (sitIndex > 0) { sitIndex--; renderSituation(); } });
nextSit.addEventListener('click', () => { if (sitIndex < HEDGING_SITUATIONS.length-1) { sitIndex++; renderSituation(); } });

// ═══════════════════════════════════════════════════════════════════════════════
//  SPEECH SYNTHESIS
// ═══════════════════════════════════════════════════════════════════════════════
function speakPhrase(text, btn) {
  if (!window.speechSynthesis) { alert('Text-to-speech is not supported in this browser.'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US'; u.rate = 0.88; u.pitch = 1;
  const voices = speechSynthesis.getVoices();
  const v = voices.find(v => v.lang.startsWith('en') && v.localService) || voices.find(v => v.lang.startsWith('en'));
  if (v) u.voice = v;
  registerGrid.querySelectorAll('.btn-listen').forEach(b => { b.classList.remove('speaking'); b.disabled = false; b.innerHTML = '&#9654; Listen'; });
  btn.classList.add('speaking'); btn.textContent = '⏸ Speaking…'; btn.disabled = true;
  u.onend = u.onerror = () => { btn.classList.remove('speaking'); btn.disabled = false; btn.innerHTML = '&#9654; Listen'; };
  speechSynthesis.speak(u);
}
window.speechSynthesis?.addEventListener?.('voiceschanged', () => {});

// ═══════════════════════════════════════════════════════════════════════════════
//  HEDGING RECORDING
// ═══════════════════════════════════════════════════════════════════════════════
hRecordBtn.addEventListener('click', () => {
  hedgeSR = createSRCtrl();
  startMicRec({
    mrRef: v => hMediaRecorder = v, chunksRef: v => hRecordChunks = v, onStop: handleHedgeStop,
    onStart() {
      hedgeSR.start();
      hRecordBtn.disabled = true; hRecordBtn.classList.add('recording'); hRecordBtn.textContent = '⏺ Recording…';
      hStopBtn.disabled = false; hPlayBtn.disabled = true;
      hHint.textContent = 'Recording…'; hHint.classList.remove('hidden');
      hedgeFeedback.hidden = true; clearErr(hErrorMsg);
    },
    onError(msg) { showErr(hErrorMsg, msg); hedgeSR = null; }
  });
});

hStopBtn.addEventListener('click', () => {
  if (hMediaRecorder?.state !== 'inactive') { hMediaRecorder.stop(); hMediaRecorder.stream.getTracks().forEach(t=>t.stop()); }
  hedgeSR?.stop();
  hStopBtn.disabled = true; hRecordBtn.disabled = false;
  hRecordBtn.classList.remove('recording'); hRecordBtn.textContent = '⏺ Record again';
});

async function handleHedgeStop() {
  const blob = new Blob(hRecordChunks, { type: hMediaRecorder.mimeType });
  if (hBlobUrl) URL.revokeObjectURL(hBlobUrl);
  hBlobUrl = URL.createObjectURL(blob); hAudio.src = hBlobUrl; hPlayBtn.disabled = false;
  hHint.textContent = 'Decoding…'; hHint.classList.remove('hidden');
  try { const buf = await decodeBlob(blob); drawWaveform(hCanvas, buf.getChannelData(0), '#7c3aed'); hHint.classList.add('hidden'); }
  catch { hHint.textContent = 'Could not decode recording for waveform'; }

  if (hedgeSR) {
    const transcript = await hedgeSR.transcript();
    if (selectedHedge) {
      const cmp = comparePhrase(transcript, selectedHedge.phrase);
      renderHedgeFeedback(cmp);
      saveSession({ type:'hedging', target: selectedHedge.phrase, score: cmp.score, spokenText: cmp.spokenText, register: selectedHedge.register, situation: HEDGING_SITUATIONS[sitIndex]?.scenario });
    } else {
      hedgeFeedback.innerHTML = transcript
        ? `<h3 class="feedback-title">🎙 Your Recording</h3>
           <div class="transcript-row"><span class="tr-label">You said:</span><span class="tr-text">"${escHtml(transcript)}"</span></div>
           <p class="fb-note">📌 Click <strong>Practice this</strong> on a phrase above to get accuracy feedback next time!</p>`
        : `<p class="fb-note">⚠️ No speech detected. Make sure your microphone is on and try again.</p>`;
      hedgeFeedback.hidden = false;
    }
  }
}

hPlayBtn.addEventListener('click', () => { if (hBlobUrl) { hAudio.src = hBlobUrl; hAudio.play().catch(()=>{}); } });

// ═══════════════════════════════════════════════════════════════════════════════
//  WEEKLY REVIEW
// ═══════════════════════════════════════════════════════════════════════════════
function renderWeeklyReview() {
  const week = getWeekSessions();
  const all  = loadSessions();

  // Date range
  const now = new Date(), weekStart = new Date(now - 6*24*60*60*1000);
  document.getElementById('weekDateRange').textContent =
    `${weekStart.toLocaleDateString('en-US',{month:'short',day:'numeric'})} – ${now.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}`;

  if (!week.length) { renderEmptyProgress(); return; }

  const avg = arr => arr.length ? Math.round(arr.reduce((a,b) => a+(b.score||0), 0)/arr.length) : 0;
  const avgScore = avg(week);
  const wordSess  = week.filter(s => s.type === 'word');
  const hedgeSess = week.filter(s => s.type === 'hedging');
  const streak    = calcStreak(all);
  const info      = scoreInfo(avgScore);

  // Stats
  document.getElementById('statsGrid').innerHTML = `
    <div class="stat-card"><span class="stat-num">${week.length}</span><span class="stat-label">Sessions this week</span></div>
    <div class="stat-card"><span class="stat-num ${info.cls}">${avgScore}%</span><span class="stat-label">Average accuracy</span></div>
    <div class="stat-card"><span class="stat-num">${streak}</span><span class="stat-label">Day streak 🔥</span></div>`;

  // Chart
  requestAnimationFrame(() => requestAnimationFrame(() => drawWeeklyChart(document.getElementById('weekChart'), week)));

  // Breakdown
  const bdEl = document.getElementById('breakdownBody');
  const bdRow = (label, sessions, avgScr) => {
    if (!sessions.length) return `<div class="breakdown-row"><span class="bd-label">${label}</span><span class="bd-note">No sessions yet</span></div>`;
    const i2 = scoreInfo(avgScr);
    return `<div class="breakdown-row"><span class="bd-label">${label}</span>
      <div class="bd-right"><span class="bd-count">${sessions.length} session${sessions.length>1?'s':''}</span>
        <div class="score-ring ${i2.cls} score-ring-sm"><span class="score-num">${avgScr}</span><span class="score-pct">%</span></div>
      </div></div>`;
  };
  let bdHtml = bdRow('🔤 Word Pronunciation', wordSess, avg(wordSess)) + bdRow('💬 Hedging Practice', hedgeSess, avg(hedgeSess));
  if (hedgeSess.length) {
    bdHtml += '<p class="fb-sub-title" style="margin-top:.75rem">Hedging by register:</p>';
    for (const [reg, lbl] of [['informal','Informal'],['semi','Semi-formal'],['formal','Formal']]) {
      const rs = hedgeSess.filter(s => s.register === reg);
      if (rs.length) { const ri = scoreInfo(avg(rs)); bdHtml += `<div class="breakdown-row" style="padding-left:.5rem"><span class="bd-label">${lbl}</span><div class="bd-right"><span class="bd-count">${rs.length} attempt${rs.length>1?'s':''}</span><div class="score-ring ${ri.cls} score-ring-sm"><span class="score-num">${avg(rs)}</span><span class="score-pct">%</span></div></div></div>`; }
    }
  }
  bdEl.innerHTML = bdHtml;

  // Needs attention
  const attEl = document.getElementById('attentionBody');
  const byTarget = {};
  for (const s of week) {
    if (!byTarget[s.target]) byTarget[s.target] = { scores:[], type:s.type };
    byTarget[s.target].scores.push(s.score||0);
  }
  const attItems = Object.entries(byTarget)
    .map(([target,{scores,type}]) => ({ target, type, avg: Math.round(scores.reduce((a,b)=>a+b,0)/scores.length), attempts:scores.length }))
    .filter(i => i.avg < 80).sort((a,b) => a.avg-b.avg).slice(0,5);
  attEl.innerHTML = attItems.length
    ? attItems.map(item => { const ai = scoreInfo(item.avg); const t = item.target?.length>50?item.target.slice(0,50)+'…':item.target;
        return `<div class="attention-item"><div class="att-left"><span class="att-target">${escHtml(t)}</span><span class="att-meta">${item.type==='word'?'🔤 Word':'💬 Hedging'} · ${item.attempts} attempt${item.attempts>1?'s':''}</span></div>
          <div class="score-ring ${ai.cls} score-ring-sm"><span class="score-num">${item.avg}</span><span class="score-pct">%</span></div></div>`; }).join('')
    : '<p class="fb-note">🎉 No weak areas detected this week — great work!</p>';

  // Tips
  const tipsEl = document.getElementById('tipsBody');
  const tips = [];
  if (avgScore >= 85) tips.push({ i:'🌟', t:"You're doing brilliantly!", b:"Challenge yourself with harder words — try 'conscientious', 'entrepreneurial', or 'pharmaceutical'." });
  else if (avgScore >= 70) tips.push({ i:'📈', t:'Good progress!', b:'Focus on words where you score below 70%. Listen to the native audio 3 times before recording.' });
  else tips.push({ i:'🔊', t:'Slow down and listen', b:'Play the native audio, then repeat just one syllable at a time before trying the full word.' });
  if (!hedgeSess.length) tips.push({ i:'💬', t:'Try Hedging Practice', b:"You haven't practised hedging yet this week. Click the Hedging tab and start with the informal register!" });
  else if (avg(hedgeSess) < 65) tips.push({ i:'📝', t:'Memorise key hedges', b:'Practise phrases like "I was wondering if…", "it seems like…", and "might be" until they feel natural.' });
  if (week.length < 5) tips.push({ i:'🗓', t:'Practise daily for best results', b:'Even 5 minutes a day makes a big difference. Try to record yourself at least 3 times per day.' });
  const formalSess = hedgeSess.filter(s => s.register==='formal');
  if (hedgeSess.length > 0 && formalSess.length < 2) tips.push({ i:'👔', t:'Challenge yourself with formal language', b:'Try the Formal register — phrases like "one could argue" and "I would have some reservations" are very useful at work.' });
  tipsEl.innerHTML = tips.map(t => `<div class="tip-item"><span class="tip-icon">${t.i}</span><div><strong>${escHtml(t.t)}</strong><p>${escHtml(t.b)}</p></div></div>`).join('');

  // Session list
  const sessEl = document.getElementById('sessionList');
  const recent = [...week].reverse().slice(0,20);
  sessEl.innerHTML = recent.map(s => {
    const si = scoreInfo(s.score||0);
    const dt = new Date(s.date).toLocaleString('en-US',{weekday:'short',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
    const tgt = s.target?.length>55?s.target.slice(0,55)+'…':s.target;
    return `<div class="session-item"><span class="sess-type">${s.type==='word'?'🔤':'💬'}</span>
      <div class="sess-main"><span class="sess-target">${escHtml(tgt||'—')}</span><span class="sess-date">${dt}</span></div>
      <div class="score-ring ${si.cls} score-ring-sm"><span class="score-num">${s.score??'—'}</span>${s.score!=null?'<span class="score-pct">%</span>':''}</div>
    </div>`;
  }).join('');
}

function drawWeeklyChart(canvas, sessions) {
  const setup = setupCanvas(canvas); if (!setup) return;
  const { ctx, w, h } = setup;
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(0,0,w,h);
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i*24*60*60*1000);
    const key = d.toDateString();
    const ds = sessions.filter(s => new Date(s.date).toDateString()===key);
    days.push({ label: d.toLocaleDateString('en-US',{weekday:'short'}), score: ds.length ? Math.round(ds.reduce((a,b)=>a+(b.score||0),0)/ds.length) : null, count: ds.length });
  }
  const barW = Math.floor(w/7) - 6, lblH = 22, topPad = 20, barAreaH = h - lblH - topPad;
  const colorMap = { excellent:'#16a34a', great:'#4f46e5', ok:'#d97706', low:'#dc2626' };
  days.forEach((day,i) => {
    const cx = i*(w/7) + (w/7)/2;
    ctx.fillStyle = '#9ca3af'; ctx.font = `${Math.max(10,Math.round(w/54))}px system-ui`; ctx.textAlign = 'center';
    ctx.fillText(day.label, cx, h-4);
    if (day.score === null) { ctx.fillStyle = '#e5e7eb'; ctx.fillRect(cx-barW/2, h-lblH-6, barW, 5); return; }
    const bH = Math.max(6, Math.round(day.score/100*barAreaH));
    const by = h - lblH - bH;
    ctx.fillStyle = colorMap[scoreInfo(day.score).cls] || '#6b7280';
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(cx-barW/2, by, barW, bH, [4,4,0,0]); ctx.fill(); }
    else { ctx.fillRect(cx-barW/2, by, barW, bH); }
    ctx.fillStyle = '#374151'; ctx.font = `bold ${Math.max(10,Math.round(w/58))}px system-ui`;
    ctx.fillText(`${day.score}%`, cx, by-4);
  });
}

function renderEmptyProgress() {
  ['statsGrid','breakdownBody','attentionBody','sessionList'].forEach(id => document.getElementById(id).innerHTML='');
  document.getElementById('tipsBody').innerHTML = `
    <div class="tip-item"><span class="tip-icon">👋</span><div><strong>Welcome to your Progress page!</strong><p>Start practising with Word Lookup or Hedging Practice to see your stats here.</p></div></div>
    <div class="tip-item"><span class="tip-icon">🎯</span><div><strong>How to get feedback</strong><p>In Word Lookup: search a word, then record yourself. In Hedging: click "📌 Practice this" on a phrase, then record yourself.</p></div></div>
    <div class="tip-item"><span class="tip-icon">📊</span><div><strong>What this page shows</strong><p>Your daily accuracy chart, best and worst words/phrases, a streak counter, and personalised tips — all based on your practice this week.</p></div></div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const setup = setupCanvas(document.getElementById('weekChart'));
    if (setup) { const { ctx, w, h } = setup; ctx.fillStyle='#f8fafc'; ctx.fillRect(0,0,w,h); ctx.fillStyle='#9ca3af'; ctx.textAlign='center'; ctx.font=`14px system-ui`; ctx.fillText('No sessions yet — start practising!', w/2, h/2); }
  }));
}

function calcStreak(sessions) {
  if (!sessions.length) return 0;
  const days = new Set(sessions.map(s => new Date(s.date).toDateString()));
  let streak = 0, d = new Date();
  if (!days.has(d.toDateString())) d = new Date(d - 24*60*60*1000);
  while (days.has(d.toDateString())) { streak++; d = new Date(d - 24*60*60*1000); }
  return streak;
}

// ═══════════════════════════════════════════════════════════════════════════════
//  TAB SWITCHING
// ═══════════════════════════════════════════════════════════════════════════════
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
    btn.classList.add('active'); btn.setAttribute('aria-selected','true');
    const target = btn.dataset.tab;
    document.querySelectorAll('.tab-panel').forEach(p => p.hidden = true);
    document.getElementById(`tab-${target}`).hidden = false;
    if (target === 'progress') renderWeeklyReview();
  });
});

// ═══════════════════════════════════════════════════════════════════════════════
//  ERROR HELPERS
// ═══════════════════════════════════════════════════════════════════════════════
function showErr(el, msg) { el.innerHTML = msg; el.hidden = false; }
function clearErr(el)     { el.textContent = ''; el.hidden = true; }

// ═══════════════════════════════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════════════════════════════
if (location.protocol !== 'file:') noticeBar.hidden = true;
noticeDismiss.addEventListener('click', () => { noticeBar.hidden = true; });

// Show SR availability note
if (!createSRCtrl().available) document.getElementById('srNote').hidden = false;

// Clear data button
document.getElementById('clearDataBtn').addEventListener('click', () => {
  if (confirm('Clear all practice history? This cannot be undone.')) {
    localStorage.removeItem(STORAGE_KEY); renderWeeklyReview();
  }
});

// Render initial state
renderSituation();
