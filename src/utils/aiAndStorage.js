// Jawad14 Progress Storage + Gamification + Chotu Ustad AI (with Alternates)

const STORAGE_KEY = 'jawad14_progress_v1';

export const DEFAULT_PROGRESS = {
  studentName: 'Jawad',
  xp: 20,
  stars: 2,
  soundOn: true,
  urduMode: 'both', // 'both' | 'roman' | 'urdu'
  completedChapters: [],
  quizScores: {},
  geminiApiKey: '',
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

export function getLevelInfo(xp = 0) {
  if (xp >= 500) return { level: 5, title: 'Class 6 Genius 🏆', nextXp: 1000, pct: Math.min(100, ((xp - 500) / 500) * 100) };
  if (xp >= 300) return { level: 4, title: 'Super Hero 🦸', nextXp: 500, pct: ((xp - 300) / 200) * 100 };
  if (xp >= 150) return { level: 3, title: 'Quiz Champ ⚡', nextXp: 300, pct: ((xp - 150) / 150) * 100 };
  if (xp >= 60)  return { level: 2, title: 'Smart Explorer 🚀', nextXp: 150, pct: ((xp - 60) / 90) * 100 };
  return { level: 1, title: 'Rookie Star 🌟', nextXp: 60, pct: (xp / 60) * 100 };
}

export function compressImageFile(file, maxWidth = 1000) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
        resolve(dataUrl.split(',')[1]);
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function callGeminiModel(model, apiKey, parts) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 900 },
      }),
    }
  );
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errText}`);
  }
  const json = await res.json();
  return json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

export async function askChotuUstad({ question, subject, chapterTitle, imageBase64, apiKey }) {
  if (!apiKey || !apiKey.trim()) {
    return {
      ok: false,
      error:
        'Chotu Ustad AI ke liye upar ⚙️ Settings mein apni free Gemini API Key lagayein. Tab tak aap neeche Chapters aur Offline Search bina internet ke use kar sakte hain!',
    };
  }

  const systemPrompt = `You are "Chotu Ustad", a super friendly, encouraging teacher for Jawad (a Class 6 student at Islamabad Model School for Boys, studying NBF Federal Board books in Pakistan).
Subject context: ${subject || 'General Class 6'} ${chapterTitle ? `- ${chapterTitle}` : ''}.
Jawad finds heavy English difficult, so ALWAYS reply clearly in 4 short, kid-friendly sections:
1) 🌟 Easy English Answer (2-4 very simple sentences he can write in exam)
2) 💬 Asaan Roman Urdu Samajh (friendly explanation in Roman Urdu with 1 everyday Pakistani example)
3) 🇵🇰 اردو میں خلاصہ (2-3 simple lines in clear Urdu script)
4) 💡 Yaad Rakhne Ki Trick (1 short memory tip!)
Do NOT use complicated words.`;

  const parts = [
    { text: `${systemPrompt}\n\nJawad's Question: ${question || 'Please explain this textbook page simply.'}` },
  ];
  if (imageBase64) {
    parts.push({
      inlineData: { mimeType: 'image/jpeg', data: imageBase64 },
    });
  }

  try {
    // Primary model: gemini-2.5-flash
    const text = await callGeminiModel('gemini-2.5-flash', apiKey.trim(), parts);
    if (text) return { ok: true, text };
    throw new Error('Empty response');
  } catch {
    try {
      // Alternate fallback model: gemini-2.0-flash
      const text2 = await callGeminiModel('gemini-2.0-flash', apiKey.trim(), parts);
      if (text2) return { ok: true, text: text2 };
    } catch (err2) {
      return {
        ok: false,
        error:
          'Internet slow hai ya API Key check karein. Tab tak aap Offline Notes aur Quiz bilkul free chala sakte hain! (' +
          (err2?.message?.slice(0, 60) || 'Network error') +
          ')',
      };
    }
  }
  return { ok: false, error: 'Jawab nahi mil saka—dobara koshish karein!' };
}