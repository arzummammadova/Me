// Prompts that Instagram viewers receive by commenting a keyword under a reel.
export type PromptId = "beyin" | "cv";

export const promptItems: {
  id: PromptId;
  keyword: string;
  reel: string;
  post: string;
}[] = [
  { id: "beyin", keyword: "BEYİN", reel: "https://www.instagram.com/reel/DgfFqBihsEA/", post: "ikinci-beyin" },
  { id: "cv", keyword: "CV", reel: "https://www.instagram.com/reel/DgdSWs9hjdR/", post: "overleaf-cv" },
];

// blog slug -> messages key + related prompt
export const promptPosts: Record<string, { key: string; prompt: PromptId }> = {
  "overleaf-cv": { key: "overleafCv", prompt: "cv" },
  "ikinci-beyin": { key: "secondBrain", prompt: "beyin" },
};

export const promptTexts: Record<PromptId, { en: string; az: string }> = {
  beyin: {
    en: `Set up my personal "second brain" as a folder of linked notes that I will open in Obsidian.

Step 1 - Interview me. Ask one question at a time, five questions max: what I do, which projects I am working on right now, who the key people in my work are, and what I want this brain to help me with.

Step 2 - Based on my answers, create a folder called "Second Brain" with this structure, as plain markdown (.md) files:
- Home.md: my main dashboard. Who I am, what matters right now, and links to every note below.
- Projects/: one note per active project (goal, status, next steps, related people).
- People/: one note per key person (role, context, last conversation).
- Ideas/: one note called Inbox.md for quick thoughts.
- Journal/: a note for today's date.
- Templates/: a short template for a project, a person and a daily note.

Step 3 - Link every note to related notes using [[note name]] so everything appears connected in Obsidian's graph view. Add simple YAML properties (type, status, date) at the top of each note.

Step 4 - From now on, whenever I give you new information, put it in the right folder, link it to related notes, and tell me in one line what you changed. Never delete or rewrite my existing notes without asking.`,
    az: `Mənim üçün Obsidian-da açacağım, bir-biri ilə əlaqəli qeydlərdən ibarət şəxsi "ikinci beyin" qur.

1-ci addım - Mənə müsahibə et. Hər dəfə bir sual ver, maksimum 5 sual: nə işlə məşğul olduğumu, hazırda hansı layihələr üzərində çalışdığımı, işimdə kimlərin vacib olduğunu və bu beynin mənə nədə kömək etməsini istədiyimi soruş.

2-ci addım - Cavablarıma əsasən "Second Brain" adlı qovluq yarat və içində sadə markdown (.md) faylları ilə bu strukturu qur:
- Home.md: əsas panel. Kim olduğum, hazırda nə vacibdir və aşağıdakı bütün qeydlərə linklər.
- Projects/: hər aktiv layihə üçün ayrıca qeyd (məqsəd, status, növbəti addımlar, əlaqəli insanlar).
- People/: hər vacib şəxs üçün ayrıca qeyd (rolu, kontekst, son söhbət).
- Ideas/: sürətli fikirlər üçün Inbox.md.
- Journal/: bugünkü tarixlə bir qeyd.
- Templates/: layihə, şəxs və gündəlik qeyd üçün qısa şablonlar.

3-cü addım - Bütün qeydləri [[qeyd adı]] formatında bir-birinə bağla ki, Obsidian-ın qraf görünüşündə hamısı birləşmiş görünsün. Hər qeydin yuxarısına sadə YAML xassələri (type, status, date) əlavə et.

4-cü addım - Bundan sonra yeni məlumat verəndə onu düzgün qovluğa yerləşdir, əlaqəli qeydlərlə bağla və nə dəyişdiyini bir sətirlə yaz. Mövcud qeydlərimi soruşmadan heç vaxt silmə və ya yenidən yazma.`,
  },
  cv: {
    en: `Act as a senior technical recruiter and a LaTeX expert. Turn my experience into a clean, ATS-friendly, one-page CV as a single Overleaf-ready LaTeX file.

Step 1 - Ask me for what you need, one question at a time: target role, the job description (paste it), my work experience, projects, education, skills, languages and links (GitHub, LinkedIn, portfolio).

Step 2 - Write the CV with these hard rules:
- Single column only. No tables for layout, no photos, no icons, no text boxes, no graphics.
- Use the standard article class with pdfLaTeX, 10-11 pt, margins about 1.5 cm, packages: geometry, enumitem, titlesec, hyperref. Add \\input{glyphtounicode} and \\pdfgentounicode=1 so the PDF text is machine-readable.
- Standard section names: Summary, Experience, Projects, Skills, Education, Languages.
- Each experience bullet: strong action verb + what I built + a measurable result (numbers, %, users, speed).
- Naturally include the exact keywords from the job description (for example React, TypeScript, REST API), without keyword stuffing.
- Links as plain \\href with visible text.

Step 3 - Output ONE complete, compilable .tex file in a code block, and nothing else inside it. After it, give me 5 short tips to tailor this CV for the next vacancy. Never invent facts: if something is missing, ask me.`,
    az: `Sən təcrübəli texniki recruiter və LaTeX mütəxəssisi kimi davran. Mənim təcrübəmi Overleaf-ə yapışdırılmağa hazır, təmiz, ATS-uyğun, bir səhifəlik CV-yə çevir (tək .tex faylı).

1-ci addım - Lazım olanları məndən bir-bir soruş: hədəf vəzifə, vakansiya mətni (yapışdıracağam), iş təcrübəm, layihələrim, təhsilim, bacarıqlarım, dillər və linklər (GitHub, LinkedIn, portfolio).

2-ci addım - CV-ni bu sərt qaydalarla yaz:
- Yalnız tək sütun. Layout üçün cədvəl, şəkil, ikon, mətn qutusu və qrafika olmasın.
- pdfLaTeX ilə standart article class, 10-11 pt, kənar boşluqlar təxminən 1.5 sm, paketlər: geometry, enumitem, titlesec, hyperref. PDF-in mətni maşın tərəfindən oxunsun deyə \\input{glyphtounicode} və \\pdfgentounicode=1 əlavə et.
- Standart bölmə adları: Summary, Experience, Projects, Skills, Education, Languages.
- Hər təcrübə bəndi: güclü feil + nə qurduğum + ölçülə bilən nəticə (rəqəm, %, istifadəçi sayı, sürət).
- Vakansiyadakı açar sözləri (məsələn React, TypeScript, REST API) təbii şəkildə, şişirtmədən daxil et.
- Linklər sadə \\href ilə, görünən mətnlə.

3-cü addım - Kod blokunda TƏK, tam və kompilyasiya olunan .tex faylı ver, blokun içində başqa heç nə olmasın. Ondan sonra bu CV-ni növbəti vakansiyaya uyğunlaşdırmaq üçün 5 qısa məsləhət yaz. Heç vaxt məlumat uydurma: nəsə çatmırsa, məndən soruş.`,
  },
};
