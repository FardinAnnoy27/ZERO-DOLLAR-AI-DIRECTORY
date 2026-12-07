/* Generated from 0_ai_stack_zero_dollar_ai_tool_directory_stack_builder.html; do not edit by hand. */

export const PAID_SUBSCRIPTIONS = [
      {
        id: 'chatgpt-plus',
        name: 'ChatGPT Plus',
        monthlyUsd: 20,
        replacementIds: ['google-ai-studio', 'claude-free', 'chatgpt-free'],
        summaryEn: 'Combine Gemini 2.5 Pro (1M context), Claude Free artifacts, and ChatGPT Free for $0/mo.',
        summaryBn: 'Gemini 2.5 Pro (১M কনটেক্সট), Claude Free এবং ChatGPT Free একসাথে ব্যবহার করে মাসে ৳২,৪০০ বাঁচান।'
      },
      {
        id: 'cursor-pro',
        name: 'Cursor / Copilot Pro',
        monthlyUsd: 20,
        replacementIds: ['cursor-free', 'github-copilot-free', 'windsurf-codeium', 'github-student-pack'],
        summaryEn: 'Stack Cursor Hobby Free, GitHub Copilot Free (2,000 completions), and Windsurf Free for zero-cost AI coding.',
        summaryBn: 'Cursor Free, GitHub Copilot Free এবং Windsurf Free একসাথে ব্যবহার করে বিনামূল্যে AI কোডিং করুন।'
      },
      {
        id: 'midjourney',
        name: 'Midjourney',
        monthlyUsd: 10,
        replacementIds: ['ideogram-free', 'flux-huggingface'],
        summaryEn: 'Crisp typographic posters on Ideogram Free + fast FLUX.1-schnell renders on Hugging Face ZeroGPU.',
        summaryBn: 'Ideogram Free-তে নির্ভুল টেক্সট ও পোস্টার এবং Hugging Face ZeroGPU-তে দ্রুত FLUX ইমেজ তৈরি করুন।'
      },
      {
        id: 'perplexity-pro',
        name: 'Perplexity Pro',
        monthlyUsd: 20,
        replacementIds: ['perplexity-free', 'notebooklm', 'consensus-free', 'semantic-scholar'],
        summaryEn: 'Pair Perplexity Academic search + Consensus peer-reviewed answers with NotebookLM 50-PDF synthesis.',
        summaryBn: 'Perplexity Academic ও Consensus সার্চের সাথে Google NotebookLM-এর ৫০টি PDF অ্যানালাইসিস ব্যবহার করুন।'
      },
      {
        id: 'gamma-pro',
        name: 'Gamma Pro',
        monthlyUsd: 15,
        replacementIds: ['gamma', 'canva-magic', 'figma-edu'],
        summaryEn: 'Generate slide decks in Gamma Free, polish visuals in Canva Magic Studio, and prototype in Figma.',
        summaryBn: 'Gamma Free দিয়ে স্লাইড ডেক, Canva Magic Studio দিয়ে ডিজাইন এবং Figma দিয়ে প্রোটোটাইপ বানান।'
      },
      {
        id: 'elevenlabs',
        name: 'ElevenLabs',
        monthlyUsd: 22,
        replacementIds: ['elevenlabs-free', 'whisper-turbotext', 'suno-free'],
        summaryEn: '10,000 monthly neural TTS characters on ElevenLabs Free + Whisper transcription + Suno music tracks.',
        summaryBn: 'ElevenLabs Free-তে মাসে ১০,০০০ অক্ষরের ভয়েসওভার, Whisper ট্রান্সক্রিপশন এবং Suno মিউজিক ট্র্যাক পান।'
      }
    ] as const;
export const AI_TOOLS = [
      {
        id: 'google-ai-studio',
        name: 'Google AI Studio',
        url: 'https://aistudio.google.com',
        category: 'coding',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Free Gemini 2.5 Pro & Flash API keys + 1M–2M token context window in browser playground',
        freeQuotaBn: 'ফ্রি Gemini 2.5 Pro ও Flash API কী + ব্রাউজারে ১M–২M টোকেন কনটেক্সট উইন্ডো',
        replacesPaid: { name: 'ChatGPT Plus', monthlyUsd: 20 },
        proTipEn: 'Free API tier logs prompts for model improvement—avoid pasting production secrets or passwords.',
        proTipBn: 'ফ্রি API টিয়ারে প্রম্পট ইমপ্রুভমেন্টের জন্য লগ হতে পারে—তাই পাসওয়ার্ড বা প্রাইভেট কী দেবেন না।',
        promptTitle: 'Full Codebase & Notes Audit',
        promptText: 'Act as a senior staff engineer. Analyze the codebase or lecture notes below: (1) Map the core architecture in 5 bullets, (2) Identify the 3 highest-risk bugs or gaps, and (3) Provide a clean step-by-step fix plan:\n\n[PASTE CODE OR NOTES HERE]'
      },
      {
        id: 'groq',
        name: 'Groq Cloud API',
        url: 'https://console.groq.com',
        category: 'coding',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '14,400 requests/day on Llama-3.3-70B & DeepSeek + Whisper audio API at 300+ tokens/sec',
        freeQuotaBn: 'প্রতিদিন ১৪,৪০০ ফ্রি রিকোয়েস্ট (Llama-3.3-70B ও Whisper) অবিশ্বাস্য স্পিডে',
        replacesPaid: { name: 'OpenAI API', monthlyUsd: 15 },
        proTipEn: 'Sub-second inference latency makes it ideal for hackathons and real-time voice or chat apps.',
        proTipBn: 'অত্যন্ত দ্রুত রেসপন্স স্পিডের কারণে হ্যাকাথন ও রিয়েল-টাইম প্রোটোটাইপের জন্য এটি সেরা।',
        promptTitle: 'Strict JSON Extractor',
        promptText: 'Return ONLY valid minified JSON with keys {"entities": [], "summary": "", "action_items": []} extracted from the text below:\n\n[PASTE TEXT]'
      },
      {
        id: 'github-copilot-free',
        name: 'GitHub Copilot Free',
        url: 'https://github.com/features/copilot',
        category: 'coding',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '2,000 code completions + 50 chat/agent requests per month free for every GitHub account',
        freeQuotaBn: 'যেকোনো ফ্রি GitHub অ্যাকাউন্টে প্রতি মাসে ২,০০০ কোড কমপ্লিশন + ৫০টি চ্যাট রিকোয়েস্ট',
        replacesPaid: { name: 'Copilot Pro', monthlyUsd: 10 },
        proTipEn: 'Built directly into VS Code with zero credit card required on the standard Free tier.',
        proTipBn: 'সরাসরি VS Code-এ বিল্ট-ইন থাকে—স্ট্যান্ডার্ড ফ্রি টিয়ারে কোনো ক্রেডিট কার্ড লাগে না।',
        promptTitle: 'Complexity & Edge-Case Audit',
        promptText: 'Review this function for time/space complexity bottlenecks, race conditions, and unhandled edge cases. Provide a clean refactored version:\n\n[PASTE FUNCTION]'
      },
      {
        id: 'cursor-free',
        name: 'Cursor Hobby (Free)',
        url: 'https://www.cursor.com',
        category: 'coding',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '2,000 free Tab completions + 50 slow premium requests/month with full codebase indexing',
        freeQuotaBn: 'প্রতি মাসে ২,০০০ ফ্রি Tab কমপ্লিশন + ৫০টি প্রিমিয়াম রিকোয়েস্ট ও ফুল কোডবেস ইনডেক্সিং',
        replacesPaid: { name: 'Cursor Pro', monthlyUsd: 20 },
        proTipEn: 'Rotate between Cursor Hobby Free and GitHub Copilot Free to double your monthly AI editor quota.',
        proTipBn: 'Cursor Hobby Free এবং GitHub Copilot Free একসাথে ব্যবহার করলে দ্বিগুণ ফ্রি কোটা পাবেন।',
        promptTitle: 'Multi-File Feature Plan',
        promptText: 'Inspect @Codebase and propose a concise 3-step implementation plan with exact file paths and edge cases before editing: [DESCRIBE FEATURE]'
      },
      {
        id: 'windsurf-codeium',
        name: 'Windsurf / Codeium Free',
        url: 'https://codeium.com/windsurf',
        category: 'coding',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Unlimited fast inline autocomplete + monthly Cascade agentic flow credits at $0',
        freeQuotaBn: 'আনলিমিটেড ফাস্ট ইনলাইন অটোকমপ্লিট + প্রতি মাসে ফ্রি Cascade এজেন্টিক ক্রেডিট',
        replacesPaid: { name: 'Cursor Pro', monthlyUsd: 20 },
        proTipEn: 'Install the Codeium extension in any IDE for unlimited fast autocomplete without credit caps.',
        proTipBn: 'যেকোনো IDE-তে Codeium এক্সটেনশন ইন্সটল করলে কোনো লিমিট ছাড়াই অটোকমপ্লিট পাওয়া যায়।',
        promptTitle: 'Clean Component Refactor',
        promptText: 'Refactor the selected component to eliminate redundant re-renders, improve accessibility labels, and keep styling concise.'
      },
      {
        id: 'v0-dev-free',
        name: 'v0.dev Free (Vercel)',
        url: 'https://v0.dev',
        category: 'coding',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Free monthly message credits to generate responsive Tailwind + React/HTML UI components',
        freeQuotaBn: 'প্রতি মাসে ফ্রি ক্রেডিট দিয়ে রেসপন্সিভ Tailwind + React/HTML UI কম্পোনেন্ট তৈরি',
        replacesPaid: { name: 'Tailwind UI', monthlyUsd: 25 },
        proTipEn: 'Include exact dark palette hex codes and responsive grid requirements in your first prompt to save credits.',
        proTipBn: 'প্রথম প্রম্পটেই কালার কোড ও রেসপন্সিভ লেআউট উল্লেখ করলে কম ক্রেডিটে নিখুঁত UI পাবেন।',
        promptTitle: 'Dark Bento Dashboard Prompt',
        promptText: 'Build a responsive dark-mode analytics card grid using Tailwind CSS with 1px translucent borders, tabular-nums metrics, and mobile-first stacking.'
      },
      {
        id: 'openrouter-free',
        name: 'OpenRouter (:free Models)',
        url: 'https://openrouter.ai/models?q=free',
        category: 'coding',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Single OpenAI-compatible API endpoint with 20+ zero-cost models (DeepSeek, Gemma 3, Llama)',
        freeQuotaBn: 'একই API এন্ডপয়েন্টে ২০টির বেশি $০ ফ্রি মডেল (DeepSeek, Gemma 3, Llama)',
        replacesPaid: { name: 'Multi-Model API', monthlyUsd: 20 },
        proTipEn: 'Always append `:free` to model IDs (e.g. `google/gemma-3-27b-it:free`) to guarantee $0.00 billing.',
        proTipBn: 'মডেল আইডির শেষে `:free` যুক্ত করলে কখনোই কোনো বিল কাটবে না।',
        promptTitle: 'OpenRouter Free Slug Config',
        promptText: 'Use model slug "google/gemma-3-27b-it:free" or "deepseek/deepseek-r1:free" at https://openrouter.ai/api/v1/chat/completions'
      },
      {
        id: 'ollama-local',
        name: 'Ollama (Offline Local AI)',
        url: 'https://ollama.com',
        category: 'coding',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Unlimited offline Qwen 2.5 Coder, Llama 3.2 & DeepSeek-R1 running locally on your machine',
        freeQuotaBn: 'ল্যাপটপে অফলাইনে আনলিমিটেড Qwen 2.5 Coder, Llama 3.2 ও DeepSeek-R1 চালান',
        replacesPaid: { name: 'ChatGPT Plus', monthlyUsd: 20 },
        proTipEn: 'Zero internet, zero rate limits, and 100% data privacy on 8GB–16GB RAM laptops.',
        proTipBn: '৮ বা ১৬ জিবি র‍্যামের ল্যাপটপে ইন্টারনেট ছাড়াই সম্পূর্ণ প্রাইভেটভাবে লোকাল AI চালানো যায়।',
        promptTitle: 'Local Qwen Coder CLI Command',
        promptText: 'ollama run qwen2.5-coder:7b "Write a zero-dependency JavaScript debounce helper with JSDoc types and unit tests."'
      },
      {
        id: 'github-student-pack',
        name: 'GitHub Student Dev Pack',
        url: 'https://education.github.com/pack',
        category: 'student',
        noCard: true,
        eduOnly: true,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Unlimited GitHub Copilot Pro + $200 DigitalOcean credits + free domains & Azure credits with .edu',
        freeQuotaBn: 'ভার্সিটির .edu ইমেইল/আইডি দিয়ে আনলিমিটেড Copilot Pro + $২০০ ক্লাউড ক্রেডিট ও ফ্রি ডোমেইন',
        replacesPaid: { name: 'Copilot Pro + Cloud', monthlyUsd: 25 },
        proTipEn: 'Students without a .edu email can verify by uploading a clear photo of their university ID card.',
        proTipBn: 'ভার্সিটির .edu ইমেইল না থাকলেও স্টুডেন্ট আইডি কার্ডের ছবি আপলোড করে অ্যাপ্রুভাল পাওয়া যায়।',
        promptTitle: 'Workspace Architecture Review',
        promptText: '@workspace Audit this repository for missing input validation, error handling, and generate unit tests for core modules.'
      },
      {
        id: 'jetbrains-edu',
        name: 'JetBrains All Products (.edu)',
        url: 'https://www.jetbrains.com/community/education/',
        category: 'student',
        noCard: true,
        eduOnly: true,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '100% free IntelliJ IDEA Ultimate, PyCharm Pro, WebStorm & CLion while enrolled as a student',
        freeQuotaBn: 'স্টুডেন্ট থাকা অবস্থায় IntelliJ IDEA Ultimate, PyCharm Pro ও WebStorm একদম ফ্রি',
        replacesPaid: { name: 'JetBrains All Products', monthlyUsd: 28 },
        proTipEn: 'Instant license activation with any university email address; renew annually until graduation.',
        proTipBn: 'যেকোনো ইউনিভার্সিটি ইমেইল দিয়েই ইনস্ট্যান্ট অ্যাক্টিভেশন পাওয়া যায়।',
        promptTitle: 'Automated Refactor Workflow',
        promptText: 'Highlight complex function -> Press Ctrl+Alt+M to extract clean helpers and run JetBrains static code inspections.'
      },
      {
        id: 'perplexity-free',
        name: 'Perplexity Free',
        url: 'https://www.perplexity.ai',
        category: 'research',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Unlimited Quick Searches with live web citations + 3–5 Pro deep searches every 4 hours',
        freeQuotaBn: 'লাইভ ওয়েব সাইটেশনসহ আনলিমিটেড Quick Search + প্রতি ৪ ঘণ্টায় ৩–৫টি Pro সার্চ',
        replacesPaid: { name: 'Perplexity Pro', monthlyUsd: 20 },
        proTipEn: 'Switch Focus to Academic when searching literature so it prioritizes peer-reviewed papers over blogs.',
        proTipBn: 'রিসার্চ পেপার খোঁজার সময় Focus থেকে Academic সিলেক্ট করলে ভুয়া ব্লগ বাদ দিয়ে আসল পেপার দেখাবে।',
        promptTitle: 'Academic Benchmark Finder',
        promptText: 'Find peer-reviewed papers and official benchmarks (2023–2026) on: [TOPIC]. List title, authors, year, key metric, and direct URL.'
      },
      {
        id: 'notebooklm',
        name: 'Google NotebookLM',
        url: 'https://notebooklm.google.com',
        category: 'research',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '100 notebooks, 50 PDFs/sources per notebook (up to 500k words each) + Audio Overviews',
        freeQuotaBn: '১০০টি নোটবুক, প্রতি নোটবুকে ৫০টি PDF সোর্স + অডিও ওভারভিউ',
        replacesPaid: { name: 'ChatPDF Plus', monthlyUsd: 20 },
        proTipEn: 'Answers strictly from your uploaded sources with clickable inline citations—zero hallucination drift.',
        proTipBn: 'নিজের আপলোড করা PDF থেকে একদম নির্ভুল রেফারেন্সসহ উত্তর দেয়—হ্যালুসিনেশন প্রায় শূন্য।',
        promptTitle: 'Citation-Grounded Literature Matrix',
        promptText: 'Using ONLY uploaded sources, build a comparison table of Methodology, Dataset, Key Findings, and Limitations across all papers with exact citations.'
      },
      {
        id: 'consensus-free',
        name: 'Consensus AI Search',
        url: 'https://consensus.app',
        category: 'research',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Unlimited scientific paper search across 200M+ papers + free monthly Consensus Meter syntheses',
        freeQuotaBn: '২০০M+ সায়েন্টিফিক পেপারে আনলিমিটেড সার্চ + প্রতি মাসে ফ্রি Consensus Meter সামারি',
        replacesPaid: { name: 'Elicit Plus', monthlyUsd: 20 },
        proTipEn: 'Ask yes/no research questions to see the Consensus Meter percentage across peer-reviewed studies.',
        proTipBn: 'যেকোনো রিসার্চ প্রশ্ন করলে কত শতাংশ গবেষণাপত্র পক্ষে বা বিপক্ষে মত দিয়েছে তা দেখা যায়।',
        promptTitle: 'Evidence Consensus Query',
        promptText: 'Does [INTERVENTION / METHOD] significantly improve [OUTCOME] compared to standard baselines in peer-reviewed studies?'
      },
      {
        id: 'semantic-scholar',
        name: 'Semantic Scholar',
        url: 'https://www.semanticscholar.org',
        category: 'research',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Unlimited AI TLDR paper summaries, citation influence graphs & open-access PDF links',
        freeQuotaBn: 'আনলিমিটেড AI TLDR পেপার সামারি, সাইটেশন গ্রাফ এবং ওপেন-অ্যাক্সেস PDF লিংক',
        replacesPaid: { name: 'Scite Assistant', monthlyUsd: 16 },
        proTipEn: 'Download open-access PDFs here and bulk-upload them into NotebookLM for instant literature synthesis.',
        proTipBn: 'এখান থেকে ওপেন-অ্যাক্সেস PDF নামিয়ে NotebookLM-এ দিলে পুরো লিটারেচার রিভিউ রেডি হয়ে যাবে।',
        promptTitle: 'Influential Citation Filter',
        promptText: 'Search "[CORE TOPIC] survey benchmark" -> Filter by "Has PDF" + sort by "Most Influential Papers".'
      },
      {
        id: 'claude-free',
        name: 'Claude.ai Free',
        url: 'https://claude.ai',
        category: 'writing',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Free Sonnet access (resets every ~5 hours) with interactive Artifacts & document analysis',
        freeQuotaBn: 'প্রতি ~৫ ঘণ্টায় রিসেট হওয়া ফ্রি Sonnet অ্যাক্সেস + ইন্টারেক্টিভ Artifacts ও ডকুমেন্ট অ্যানালাইসিস',
        replacesPaid: { name: 'Claude Pro', monthlyUsd: 20 },
        proTipEn: 'Best free model for natural human-like writing, structured editing, and live React/SVG Artifacts.',
        proTipBn: 'ন্যাচারাল রাইটিং এবং ইন্টারেক্টিভ কোড আর্টিফ্যাক্ট বানানোর জন্য ফ্রি মডেলগুলোর মধ্যে সেরা।',
        promptTitle: 'Concise Humanizer Rewrite',
        promptText: 'Rewrite the draft below so it reads like a sharp, clear human engineer wrote it. Remove buzzwords and filler while keeping 100% of facts:\n\n[PASTE DRAFT]'
      },
      {
        id: 'chatgpt-free',
        name: 'ChatGPT Free',
        url: 'https://chatgpt.com',
        category: 'writing',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Free GPT-4o / o4-mini access, live web search, Python data analysis & file uploads',
        freeQuotaBn: 'ফ্রি GPT-4o / o4-mini অ্যাক্সেস, ওয়েব সার্চ, Python ডেটা অ্যানালাইসিস ও ফাইল আপলোড',
        replacesPaid: { name: 'ChatGPT Plus', monthlyUsd: 20 },
        proTipEn: 'Enable Temporary Chat when drafting sensitive documents so conversations are not used for training.',
        proTipBn: 'সেনসিটিভ ডকুমেন্ট লেখার সময় Temporary Chat অন রাখলে ডেটা ট্রেনিংয়ে যাবে না।',
        promptTitle: 'Sharp MVP Scope Critique',
        promptText: 'Critique my project idea below in 3 sections: (1) Biggest user adoption risk, (2) Tightest 48-hour MVP scope, and (3) Best distribution channel:\n\n[DESCRIBE IDEA]'
      },
      {
        id: 'languagetool-free',
        name: 'LanguageTool Free',
        url: 'https://languagetool.org',
        category: 'writing',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Unlimited grammar, punctuation & style checks (up to 10,000 chars per check, no signup needed)',
        freeQuotaBn: 'কোনো সাইনআপ ছাড়াই আনলিমিটেড গ্রামার ও স্টাইল চেক (প্রতিবার ১০,০০০ অক্ষর পর্যন্ত)',
        replacesPaid: { name: 'Grammarly Pro', monthlyUsd: 12 },
        proTipEn: 'Turn on Picky Mode in the editor to catch passive voice, wordiness, and academic tone issues.',
        proTipBn: 'এডিটরে Picky Mode অন করলে থিসিস বা কভার লেটারের প্যাসিভ ভয়েস ও একাডেমিক টোন ঠিক করা যায়।',
        promptTitle: 'Picky Academic Check',
        promptText: 'Paste up to 10,000 characters at languagetool.org and toggle Picky Mode for thesis-grade clarity.'
      },
      {
        id: 'quillbot-free',
        name: 'QuillBot Free',
        url: 'https://quillbot.com',
        category: 'writing',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Unlimited Standard & Fluency paraphrasing + free Summarizer & APA/IEEE Citation Generator',
        freeQuotaBn: 'আনলিমিটেড Standard ও Fluency প্যারাফ্রেজিং + ফ্রি সামারাইজার ও APA/IEEE সাইটেশন জেনারেটর',
        replacesPaid: { name: 'QuillBot Premium', monthlyUsd: 10 },
        proTipEn: 'Use the free Citation Generator tab to format APA, IEEE, and MLA references with zero account friction.',
        proTipBn: 'ফ্রি Citation Generator ট্যাব দিয়ে কোনো সাইনআপ ছাড়াই APA, IEEE ও MLA রেফারেন্স সাজানো যায়।',
        promptTitle: 'Academic Clarity Paraphrase',
        promptText: 'Paste dense draft sentences into QuillBot Fluency mode to improve sentence flow without altering technical terms.'
      },
      {
        id: 'notion-edu',
        name: 'Notion Plus (.edu)',
        url: 'https://www.notion.so/product/notion-for-education',
        category: 'student',
        noCard: true,
        eduOnly: true,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '100% free Notion Plus plan (unlimited file uploads, 30-day version history, 100 guests) with .edu',
        freeQuotaBn: 'ভার্সিটির .edu ইমেইল দিয়ে আনলিমিটেড ফাইল আপলোড ও ৩০ দিনের ভার্সন হিস্ট্রিসহ ফ্রি Notion Plus',
        replacesPaid: { name: 'Notion Plus', monthlyUsd: 10 },
        proTipEn: 'Register with your personal Gmail first, then switch your email to your .edu address in Settings.',
        proTipBn: 'আগে ব্যক্তিগত জিমেইল দিয়ে অ্যাকাউন্ট খুলে Settings থেকে .edu ইমেইল পরিবর্তন করলে অ্যাকাউন্ট আজীবন নিরাপদ থাকে।',
        promptTitle: 'Semester Research OS',
        promptText: 'Build a 3-view Notion database tracking Courses, NotebookLM Source Links, and Weekly Submission Deadlines.'
      },
      {
        id: 'gamma',
        name: 'Gamma.app Free',
        url: 'https://gamma.app',
        category: 'design',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '400 AI credits (~10 complete presentation decks) + clean PDF & PowerPoint (.pptx) export',
        freeQuotaBn: '৪০০ AI ক্রেডিট (~১০টি পূর্ণ প্রেজেন্টেশন ডেক) + PDF ও PowerPoint (.pptx) এক্সপোর্ট',
        replacesPaid: { name: 'Gamma Pro', monthlyUsd: 15 },
        proTipEn: 'Paste a structured slide-by-slide outline instead of a 1-line prompt to get far sharper layouts.',
        proTipBn: 'এক লাইনের প্রম্পটের বদলে স্লাইড আকারে আউটলাইন পেস্ট করলে অনেক ভালো ডিজাইন তৈরি হয়।',
        promptTitle: '8-Slide Pitch Deck Blueprint',
        promptText: 'Create an 8-slide pitch deck:\nSlide 1: Title & One-Line Value Prop\nSlide 2: Core Problem\nSlide 3: Live Product Workflow\nSlide 4: Architecture\nSlide 5: Key Differentiation\nSlide 6: Validation Metrics\nSlide 7: Sustainability\nSlide 8: Next Milestones'
      },
      {
        id: 'canva-magic',
        name: 'Canva Magic Studio Free',
        url: 'https://www.canva.com',
        category: 'design',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Free Magic Write, Magic Design templates + 100% free Canva Pro for verified .edu students',
        freeQuotaBn: 'ফ্রি Magic Write ও টেমপ্লেট + ভেরিফায়েড .edu স্টুডেন্টদের জন্য সম্পূর্ণ ফ্রি Canva Pro',
        replacesPaid: { name: 'Adobe Express', monthlyUsd: 13 },
        proTipEn: 'Filter templates by "Free" or verify your student status via GitHub Student Pack for full Pro tools.',
        proTipBn: 'টেমপ্লেট ফিল্টারে "Free" সিলেক্ট করুন অথবা GitHub Student Pack দিয়ে সম্পূর্ণ Pro আনলক করুন।',
        promptTitle: 'Tech Carousel Layout Query',
        promptText: 'Search "Minimal Bento Tech Presentation" in Canva -> Filter by Free -> Export 2x PNG slides.'
      },
      {
        id: 'figma-edu',
        name: 'Figma Pro (.edu)',
        url: 'https://www.figma.com/education/',
        category: 'student',
        noCard: true,
        eduOnly: true,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '100% free Figma Professional, Dev Mode & unlimited FigJam boards for verified students',
        freeQuotaBn: 'ভেরিফায়েড স্টুডেন্টদের জন্য ১০০% ফ্রি Figma Professional, Dev Mode এবং আনলিমিটেড FigJam বোর্ড',
        replacesPaid: { name: 'Figma Professional', monthlyUsd: 15 },
        proTipEn: 'Includes Figma Dev Mode so you can inspect exact CSS/Tailwind spacing and color tokens directly.',
        proTipBn: 'এর সাথে Figma Dev Mode ফ্রি থাকে, যা দিয়ে সরাসরি Tailwind/CSS মান কপি করা যায়।',
        promptTitle: 'FigJam User Flow Diagram',
        promptText: 'Open FigJam -> Generate Diagram -> "Create a 4-step user onboarding and dashboard flow for a web app."'
      },
      {
        id: 'ideogram-free',
        name: 'Ideogram Free',
        url: 'https://ideogram.ai',
        category: 'media',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '10 slow credits/week (~40 images/mo) with industry-leading accurate text & logo typography',
        freeQuotaBn: 'প্রতি সপ্তাহে ১০টি ফ্রি ক্রেডিট (~মাসে ৪০টি ইমেজ) + পোস্টারে নির্ভুল টেক্সট ও লোগো রেন্ডারিং',
        replacesPaid: { name: 'Midjourney', monthlyUsd: 10 },
        proTipEn: 'Best free generator when your poster, thumbnail, or logo needs crisp, accurately spelled text.',
        proTipBn: 'পোস্টার, লোগো বা থাম্বনেইলে নির্ভুল ইংরেজি টেক্সট লেখার জন্য ফ্রি টুলগুলোর মধ্যে এটি সেরা।',
        promptTitle: 'Typographic Tech Poster Prompt',
        promptText: 'Minimalist obsidian dark poster with bold clean white sans-serif typography reading "ZERO-DOLLAR AI STACK", subtle emerald geometric grid lines'
      },
      {
        id: 'flux-huggingface',
        name: 'FLUX.1 (Hugging Face)',
        url: 'https://huggingface.co/spaces/black-forest-labs/FLUX.1-schnell',
        category: 'media',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Free daily ZeroGPU image generations running Black Forest Labs FLUX.1-schnell in 4 steps',
        freeQuotaBn: 'ফ্রি ZeroGPU কোটায় Black Forest Labs-এর FLUX.1-schnell দিয়ে দ্রুত হাই-রেজোলিউশন ইমেজ',
        replacesPaid: { name: 'Midjourney', monthlyUsd: 10 },
        proTipEn: 'Generates photorealistic renders and UI illustrations in under 4 seconds with zero signup friction.',
        proTipBn: 'কোনো পেইড সাবস্ক্রিপশন ছাড়াই ৪ সেকেন্ডের কম সময়ে ফটোরিয়ালিস্টিক ইমেজ জেনারেট করে।',
        promptTitle: '3D Obsidian Glass Render Prompt',
        promptText: 'Isometric 3D frosted dark glass workstation hardware, subtle emerald and cyan rim lighting, clean studio obsidian background, 8k'
      },
      {
        id: 'capcut-free',
        name: 'CapCut Desktop Free',
        url: 'https://www.capcut.com',
        category: 'media',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: 'Unlimited 1080p/4K timeline editing, keyframes, speed ramps & free monthly auto-captions',
        freeQuotaBn: 'আনলিমিটেড ১০৮০p/৪K টাইমলাইন এডিটিং, কি-ফ্রেম, স্পিড র‍্যাম্প এবং ফ্রি অটো-ক্যাপশন',
        replacesPaid: { name: 'Premiere Pro', monthlyUsd: 22 },
        proTipEn: 'Stick to non-Pro transitions and filters during editing so your 1080p export stays 100% free.',
        proTipBn: 'এডিট করার সময় "Pro" ব্যাজ ছাড়া ইফেক্ট ব্যবহার করলে এক্সপোর্ট করার সময় কোনো পেমেন্ট চাইবে না।',
        promptTitle: '30-Sec Product Demo Pacing',
        promptText: '0-3s Show final result first -> 3-18s 1.25x screen walkthrough with zoom-ins -> 18-28s Savings breakdown -> Clean cut.'
      },
      {
        id: 'elevenlabs-free',
        name: 'ElevenLabs Free',
        url: 'https://elevenlabs.io',
        category: 'audio',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '10,000 free characters/month (~10 minutes of ultra-realistic voiceover) across 29 languages',
        freeQuotaBn: 'প্রতি মাসে ১০,০০০ ফ্রি অক্ষর (~১০ মিনিটের ন্যাচারাল ভয়েসওভার) ২৯টি ভাষায়',
        replacesPaid: { name: 'ElevenLabs Starter', monthlyUsd: 22 },
        proTipEn: 'Save your 10k monthly quota for short 45-second LinkedIn or YouTube demo hooks where voice quality matters most.',
        proTipBn: '৪৫ সেকেন্ডের ছোট ডেমো ভিডিওর ভয়েসওভারের জন্য এই ১০,০০০ ফ্রি অক্ষর ব্যবহার করলে স্টুডিও কোয়ালিটি পাবেন।',
        promptTitle: 'Crisp 45-Sec Narration Script',
        promptText: 'Most developers pay over a hundred dollars a month for AI tools. Here is how to replace every single one of them with verified zero-dollar alternatives.'
      },
      {
        id: 'suno-free',
        name: 'Suno AI Free',
        url: 'https://suno.com',
        category: 'audio',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '50 credits resetting every 24 hours (10 full custom tracks/day for personal & demo projects)',
        freeQuotaBn: 'প্রতি ২৪ ঘণ্টায় ৫০ ক্রেডিট রিসেট হয় (প্রতিদিন ১০টি কাস্টম মিউজিক ট্র্যাক)',
        replacesPaid: { name: 'Epidemic Sound', monthlyUsd: 15 },
        proTipEn: 'Enable Instrumental mode to generate clean lo-fi synth backing tracks for software demo videos.',
        proTipBn: 'সফটওয়্যার ডেমো ভিডিওর ব্যাকগ্রাউন্ড মিউজিক বানাতে Instrumental মোড অন করে প্রম্পট দিন।',
        promptTitle: 'Clean Demo Synth Track Prompt',
        promptText: 'Instrumental ambient electronic, 96 BPM, warm analog synth pads, subtle soft percussion, clean modern product demo background, no vocals'
      },
      {
        id: 'whisper-turbotext',
        name: 'Whisper Colab / TurboScribe',
        url: 'https://turboscribe.ai',
        category: 'audio',
        noCard: true,
        eduOnly: false,
        verifiedDate: 'Dec 2026',
        freeQuotaEn: '3 free 30-min audio/video transcriptions daily (99.8% Whisper accuracy in 98+ languages)',
        freeQuotaBn: 'প্রতিদিন ৩টি ৩০-মিনিটের ফ্রি অডিও/ভিডিও ট্রান্সক্রিপশন (বাংলাসহ ৯৮+ ভাষায় নিখুঁত টেক্সট)',
        replacesPaid: { name: 'Otter.ai Pro', monthlyUsd: 17 },
        proTipEn: 'Transcribe recorded lectures or interviews into clean text, then drop the transcript into NotebookLM.',
        proTipBn: 'ক্লাস লেকচার বা ইন্টারভিউ টেক্সটে রূপান্তর করে সরাসরি NotebookLM-এ দিলে নোটস তৈরি হয়ে যাবে।',
        promptTitle: 'Lecture Transcript Cleanup Prompt',
        promptText: 'Turn this raw Whisper lecture transcript into structured study notes with Key Definitions, Formulas, and 5 Exam Review Questions:\n\n[PASTE TRANSCRIPT]'
      }
    ] as const;
export const COMBO_RECIPES = [
      {
        id: 'recipe-thesis',
        titleEn: 'Thesis & Research Pipeline',
        titleBn: 'থিসিস ও রিসার্চ পাইপলাইন',
        descEn: 'Discover peer-reviewed papers, synthesize 50 PDFs with inline citations, and polish academic grammar.',
        descBn: 'আসল রিসার্চ পেপার খুঁজুন, ৫০টি PDF থেকে রেফারেন্সসহ সামারি করুন এবং একাডেমিক গ্রামার ঠিক করুন।',
        toolIds: ['perplexity-free', 'notebooklm', 'languagetool-free'],
        savedUsd: 52,
        stepsEn: [
          'Step 1 — Perplexity Free: Switch Focus to Academic and collect 8–10 peer-reviewed open-access PDFs.',
          'Step 2 — Google NotebookLM: Upload all PDFs into one notebook to generate a citation-linked synthesis matrix.',
          'Step 3 — LanguageTool Free: Paste your draft with Picky Mode enabled to eliminate passive voice and grammar flaws.'
        ],
        stepsBn: [
          'ধাপ ১ — Perplexity Free: Focus থেকে Academic সিলেক্ট করে ৮–১০টি আসল রিসার্চ পেপার সংগ্রহ করুন।',
          'ধাপ ২ — Google NotebookLM: সব PDF এক নোটবুকে আপলোড করে রেফারেন্সসহ তুলনামূলক সামারি নিন।',
          'ধাপ ৩ — LanguageTool Free: আপনার ড্রাফট পেস্ট করে Picky Mode দিয়ে একাডেমিক গ্রামার ঠিক করুন।'
        ],
        promptChain: '=== STEP 1: PERPLEXITY ACADEMIC ===\nFind 8 peer-reviewed studies (2022–2026) on [YOUR THESIS TOPIC]. Include authors, year, dataset, and open-access PDF link.\n\n=== STEP 2: GOOGLE NOTEBOOKLM ===\nUsing ONLY uploaded sources, build a table comparing Methodology, Key Findings, and Research Gaps with exact page citations.\n\n=== STEP 3: LANGUAGETOOL FREE ===\nPaste draft into languagetool.org -> Enable Picky Mode for academic clarity.'
      },
      {
        id: 'recipe-fullstack',
        titleEn: 'Full-Stack AI Coder',
        titleBn: 'ফুল-স্ট্যাক এআই কোডার',
        descEn: 'Generate responsive Tailwind components, run AI editor completions, and power apps with 1M-context free APIs.',
        descBn: 'রেসপন্সিভ Tailwind UI বানান, ফ্রি AI এডিটরে কোড লিখুন এবং ১M-কনটেক্সট ফ্রি API দিয়ে অ্যাপ চালু করুন।',
        toolIds: ['v0-dev-free', 'cursor-free', 'google-ai-studio'],
        savedUsd: 65,
        stepsEn: [
          'Step 1 — v0.dev Free: Generate your dark-mode Bento UI layout in 1–2 precise prompts.',
          'Step 2 — Cursor Hobby Free: Use codebase indexing and Tab completions to wire business logic cleanly.',
          'Step 3 — Google AI Studio: Generate a free Gemini 2.5 Flash API key to power live AI features at $0.'
        ],
        stepsBn: [
          'ধাপ ১ — v0.dev Free: ১–২টি নির্ভুল প্রম্পটে ডার্ক-মোড Bento UI লেআউট তৈরি করুন।',
          'ধাপ ২ — Cursor Hobby Free: কোডবেস ইনডেক্সিং ও Tab কমপ্লিশন দিয়ে লজিক যুক্ত করুন।',
          'ধাপ ৩ — Google AI Studio: ফ্রি Gemini 2.5 Flash API কী দিয়ে লাইভ AI ফিচার চালু করুন।'
        ],
        promptChain: '=== STEP 1: V0.DEV UI ===\nBuild a responsive dark-mode dashboard using Tailwind CSS with 1px translucent borders and mobile-first grid layout for: [APP IDEA].\n\n=== STEP 2: CURSOR HOBBY ===\nInspect @Codebase and add client-side localStorage persistence with error boundaries.\n\n=== STEP 3: GOOGLE AI STUDIO ===\nCreate a free API key at aistudio.google.com/apikey and call gemini-2.5-flash.'
      },
      {
        id: 'recipe-pitch',
        titleEn: 'Hackathon Pitch Deck',
        titleBn: 'হ্যাকাথন পিচ ডেক',
        descEn: 'Distill your product story, auto-generate an 8-slide deck, and export high-resolution presentation slides.',
        descBn: 'প্রজেক্টের গল্প সাজান, অটোমেটিক ৮-স্লাইডের ডেক বানান এবং হাই-রেজোলিউশন স্লাইড এক্সপোর্ট করুন।',
        toolIds: ['claude-free', 'gamma', 'canva-magic'],
        savedUsd: 48,
        stepsEn: [
          'Step 1 — Claude.ai Free: Condense raw project notes into a tight 8-slide problem-solution-traction outline.',
          'Step 2 — Gamma.app Free: Paste the 8-slide outline to generate structured cards and export to PPTX/PDF.',
          'Step 3 — Canva Magic Studio: Add custom architecture visuals and export crisp 2x PNG slides.'
        ],
        stepsBn: [
          'ধাপ ১ — Claude.ai Free: প্রজেক্টের নোটগুলোকে ৮ স্লাইডের Problem-Solution আউটলাইনে সাজান।',
          'ধাপ ২ — Gamma.app Free: আউটলাইন পেস্ট করে পুরো স্লাইড ডেক জেনারেট করুন।',
          'ধাপ ৩ — Canva Magic Studio: কাস্টম ডায়াগ্রাম বসিয়ে 2x PNG স্লাইড এক্সপোর্ট করুন।'
        ],
        promptChain: '=== STEP 1: CLAUDE FREE ===\nTurn this raw project description into a punchy 8-slide hackathon pitch outline (max 25 words per slide): [PASTE NOTES]\n\n=== STEP 2: GAMMA.APP ===\nCreate -> Paste in text -> Select 8 cards -> Generate presentation.\n\n=== STEP 3: CANVA MAGIC STUDIO ===\nImport slides or refine cover visual -> Export 2x PNG.'
      },
      {
        id: 'recipe-video',
        titleEn: 'Faceless Video Studio',
        titleBn: 'ফেসলেস ভিডিও স্টুডিও',
        descEn: 'Write a high-retention 45s script, generate realistic neural narration, and edit with free auto-captions.',
        descBn: '৪৫ সেকেন্ডের স্ক্রিপ্ট লিখুন, ন্যাচারাল ভয়েসওভার বানান এবং ফ্রি অটো-ক্যাপশনসহ ভিডিও এডিট করুন।',
        toolIds: ['chatgpt-free', 'elevenlabs-free', 'capcut-free'],
        savedUsd: 64,
        stepsEn: [
          'Step 1 — ChatGPT Free: Draft a 110-word demo script opening with a strong 3-second visual hook.',
          'Step 2 — ElevenLabs Free: Render crisp neural voiceover using your 10,000 monthly free characters.',
          'Step 3 — CapCut Desktop Free: Sync screen capture + narration, apply auto-captions, and export 1080p.'
        ],
        stepsBn: [
          'ধাপ ১ — ChatGPT Free: প্রথম ৩ সেকেন্ডের হুকসহ ১১০ শব্দের একটি আকর্ষণীয় স্ক্রিপ্ট লিখুন।',
          'ধাপ ২ — ElevenLabs Free: মাসে ১০,০০০ ফ্রি অক্ষরের কোটায় ন্যাচারাল ভয়েসওভার তৈরি করুন।',
          'ধাপ ৩ — CapCut Desktop Free: স্ক্রিন রেকর্ডিং ও ভয়েস সিঙ্ক করে অটো-ক্যাপশনসহ 1080p এক্সপোর্ট দিন।'
        ],
        promptChain: '=== STEP 1: CHATGPT SCRIPT ===\nWrite a 45-second (110-word) product demo script on [TOPIC]. Open with a bold contrarian hook in sentence one.\n\n=== STEP 2: ELEVENLABS FREE ===\nPaste script into elevenlabs.io Speech Synthesis -> Download MP3.\n\n=== STEP 3: CAPCUT DESKTOP ===\nImport MP3 + screen capture -> Auto Captions -> Export 1080p 60fps.'
      }
    ] as const;
export const QUOTA_HACKS = [
      {
        id: 'hack-claude-gemini',
        hitTool: 'Claude Free (5-hr Message Cap)',
        relayTool: 'Google AI Studio (1M Context Free)',
        relayUrl: 'https://aistudio.google.com',
        descEn: 'When Claude hits its 5-hour rolling message cap mid-refactor, copy this state-compression prompt and paste your code + summary straight into Google AI Studio’s 1M token window.',
        descBn: 'কোডিং বা লেখার মাঝপথে Claude-এর ৫-ঘণ্টার মেসেজ লিমিট শেষ হলে এই হ্যান্ডঅফ প্রম্পট দিয়ে Google AI Studio-র ১M কনটেক্সট উইন্ডোতে কাজ চালিয়ে যান।',
        handoffPrompt: 'SESSION HANDOFF SUMMARY:\nCompress our current progress into: (1) Exact Goal, (2) Completed Code/Decisions, (3) Active Bug or Next Step, and (4) Constraints. Keep under 250 words so I can paste into a fresh LLM session with zero context loss.'
      },
      {
        id: 'hack-chatgpt-groq',
        hitTool: 'ChatGPT Free (GPT-4o Cap)',
        relayTool: 'Groq Cloud (Llama-3.3-70B — 14,400/day)',
        relayUrl: 'https://console.groq.com',
        descEn: 'Hit ChatGPT Free’s daily GPT-4o limit? Relay your structured prompt to Groq’s free playground or API for 14,400 daily requests at 300+ tokens/sec.',
        descBn: 'ChatGPT Free-তে দৈনিক GPT-4o লিমিট শেষ হলে Groq-এর ফ্রি প্লেগ্রাউন্ডে প্রতিদিন ১৪,৪০০ রিকোয়েস্টে কাজ চালিয়ে যান।',
        handoffPrompt: 'Continue the task below with concise, direct technical output. Follow all formatting constraints strictly and avoid introductory filler:\n\n[PASTE TASK & CONTEXT]'
      },
      {
        id: 'hack-perplexity-consensus',
        hitTool: 'Perplexity Pro Search (4-hr Cap)',
        relayTool: 'Consensus + Semantic Scholar',
        relayUrl: 'https://consensus.app',
        descEn: 'When Perplexity Pro deep searches pause, switch to Consensus AI Search + Semantic Scholar to pull peer-reviewed PDFs and feed them into NotebookLM.',
        descBn: 'Perplexity Pro সার্চ লিমিট শেষ হলে Consensus AI ও Semantic Scholar থেকে পিয়ার-রিভিউড PDF নিয়ে NotebookLM-এ দিন।',
        handoffPrompt: 'Extract the 5 most precise academic boolean search queries from my research topic so I can pull open-access papers on Consensus and Semantic Scholar:'
      },
      {
        id: 'hack-image-relay',
        hitTool: 'ChatGPT Image Cap (Daily Limit)',
        relayTool: 'Ideogram Free + Hugging Face FLUX',
        relayUrl: 'https://huggingface.co/spaces/black-forest-labs/FLUX.1-schnell',
        descEn: 'Out of daily image generations in ChatGPT? Move text-heavy posters to Ideogram Free and general visual concepts to FLUX.1-schnell on Hugging Face ZeroGPU.',
        descBn: 'ChatGPT-তে দৈনিক ইমেজ লিমিট শেষ হলে টেক্সটযুক্ত পোস্টারের জন্য Ideogram Free এবং সাধারণ ইমেজের জন্য Hugging Face FLUX ব্যবহার করুন।',
        handoffPrompt: 'Rewrite my rough image concept into a high-precision FLUX.1 prompt specifying: Subject, Camera Framing, Rim Lighting, Obsidian/Emerald Palette, and Clean Composition:'
      }
    ] as const;
export const REALITY_MATRIX = [
      {
        workflowEn: 'Full-Stack Coding & Debugging',
        workflowBn: 'ফুল-স্ট্যাক কোডিং ও ডিবাগিং',
        pct: 95,
        combo: 'Cursor Free + GitHub Copilot Free + Google AI Studio',
        whenPaidEn: 'Only if you work 8+ hrs/day on large proprietary enterprise monorepos requiring strict zero-data-retention SOC2 compliance.',
        whenPaidBn: 'শুধুমাত্র যদি বড় এন্টারপ্রাইজ প্রজেক্টে প্রতিদিন ৮+ ঘণ্টা কাজ করেন এবং স্ট্রিক্ট SOC2 প্রাইভেসি গ্যারান্টি লাগে।'
      },
      {
        workflowEn: 'Thesis & Literature Review',
        workflowBn: 'থিসিস ও লিটারেচার রিভিউ',
        pct: 92,
        combo: 'Perplexity Free + Consensus + Google NotebookLM',
        whenPaidEn: 'Only if you need automated systematic screening across 500+ paywalled journal articles in a single batch.',
        whenPaidBn: 'শুধুমাত্র যদি একসাথে ৫০০+ পেইড জার্নাল আর্টিকেল ব্যাচ স্ক্রিনিং করার প্রয়োজন হয়।'
      },
      {
        workflowEn: 'Academic & Technical Writing',
        workflowBn: 'একাডেমিক ও টেকনিক্যাল রাইটিং',
        pct: 90,
        combo: 'Claude.ai Free + LanguageTool Picky Mode + QuillBot',
        whenPaidEn: 'Only if you draft 10,000+ words daily and repeatedly hit Claude’s 5-hour rolling message cap.',
        whenPaidBn: 'শুধুমাত্র যদি প্রতিদিন ১০,০০০+ শব্দ লিখতে গিয়ে বারবার ৫-ঘণ্টার মেসেজ লিমিটে আটকে যান।'
      },
      {
        workflowEn: 'Pitch Decks & UI Prototyping',
        workflowBn: 'পিচ ডেক ও UI প্রোটোটাইপিং',
        pct: 85,
        combo: 'Gamma Free + Canva Magic Studio + Figma (.edu)',
        whenPaidEn: 'Only if you produce 15+ client presentation decks every month or require custom brand font kits in Gamma.',
        whenPaidBn: 'শুধুমাত্র যদি প্রতি মাসে ক্লায়েন্টদের জন্য ১৫টির বেশি স্লাইড ডেক বানাতে হয়।'
      },
      {
        workflowEn: 'Image & Poster Generation',
        workflowBn: 'ইমেজ ও পোস্টার জেনারেশন',
        pct: 82,
        combo: 'Ideogram Free + FLUX.1-schnell (Hugging Face)',
        whenPaidEn: 'Only if you run a commercial studio needing private stealth generations and 1,000+ high-res renders/mo.',
        whenPaidBn: 'শুধুমাত্র যদি কমার্শিয়াল এজেন্সির জন্য মাসে ১,০০০+ প্রাইভেট হাই-রেজোলিউশন ইমেজ লাগে।'
      },
      {
        workflowEn: 'Voiceover, Music & Transcription',
        workflowBn: 'ভয়েসওভার, মিউজিক ও ট্রান্সক্রিপশন',
        pct: 86,
        combo: 'ElevenLabs Free + Whisper/TurboScribe + Suno Free',
        whenPaidEn: 'Only if you need custom voice cloning of a specific actor or commercial streaming rights for Suno tracks.',
        whenPaidBn: 'শুধুমাত্র যদি নির্দিষ্ট কারো ভয়েস ক্লোনিং বা কমার্শিয়াল মিউজিক লাইসেন্স লাগে।'
      }
    ] as const;
export const QUIZ_QUESTIONS = [
      {
        step: 1,
        titleEn: 'Select your primary role',
        titleBn: 'আপনার প্রধান পরিচয় নির্বাচন করুন',
        key: 'role',
        options: [
          { val: 'student', badge: '01', labelEn: 'Student', labelBn: 'শিক্ষার্থী (Student)', subEn: 'Assignments, exam prep, slides & free .edu perks', subBn: 'অ্যাসাইনমেন্ট, পরীক্ষার প্রস্তুতি, স্লাইড ও .edu প্যাক' },
          { val: 'dev', badge: '02', labelEn: 'Developer', labelBn: 'ডেভেলপার (Developer)', subEn: 'Full-stack coding, AI editors & zero-cost LLM APIs', subBn: 'ফুল-স্ট্যাক কোডিং, AI এডিটর ও ফ্রি LLM API' },
          { val: 'creator', badge: '03', labelEn: 'Creator', labelBn: 'ক্রিয়েটর (Creator)', subEn: 'Thumbnails, voiceovers, scripts & short-form video', subBn: 'থাম্বনেইল, ভয়েসওভার, স্ক্রিপ্ট ও ভিডিও এডিটিং' },
          { val: 'researcher', badge: '04', labelEn: 'Researcher', labelBn: 'গবেষক (Researcher)', subEn: 'Literature reviews, citations & multi-PDF synthesis', subBn: 'লিটারেচার রিভিউ, সাইটেশন ও মাল্টি-PDF অ্যানালাইসিস' }
        ]
      },
      {
        step: 2,
        titleEn: 'Choose your primary goal',
        titleBn: 'আপনার প্রধান লক্ষ্য কী?',
        key: 'goal',
        options: [
          { val: 'thesis', badge: 'A', labelEn: 'Thesis & Papers', labelBn: 'থিসিস ও রিসার্চ পেপার', subEn: 'Peer-reviewed search + zero-hallucination PDF Q&A', subBn: 'পিয়ার-রিভিউড সার্চ ও নির্ভুল PDF অ্যানালাইসিস' },
          { val: 'coding', badge: 'B', labelEn: 'Full-Stack Coding', labelBn: 'ফুল-স্ট্যাক কোডিং', subEn: 'AI IDE completions + 1M context free API keys', subBn: 'AI IDE কমপ্লিশন ও ১M কনটেক্সট ফ্রি API' },
          { val: 'design', badge: 'C', labelEn: 'Pitch Deck & Design', labelBn: 'পিচ ডেক ও ডিজাইন', subEn: 'Instant slide decks, UI components & vector assets', subBn: 'স্লাইড ডেক, UI কম্পোনেন্ট ও ভেক্টর ডিজাইন' },
          { val: 'video', badge: 'D', labelEn: 'Content & Video', labelBn: 'কনটেন্ট ও ভিডিও', subEn: 'Scripts, neural narration, music & 1080p editing', subBn: 'স্ক্রিপ্ট, নিউরাল ভয়েসওভার, মিউজিক ও এডিটিং' }
        ]
      },
      {
        step: 3,
        titleEn: 'Choose your account access level',
        titleBn: 'আপনার অ্যাকাউন্ট অ্যাক্সেসের ধরন কী?',
        key: 'access',
        options: [
          { val: 'nocard', badge: 'FREE', labelEn: 'No Credit Card Only', labelBn: 'শুধুমাত্র নো ক্রেডিট কার্ড', subEn: 'Works immediately with a standard personal email', subBn: 'যেকোনো সাধারণ ইমেইল দিয়েই সাথে সাথে চলবে' },
          { val: 'edu', badge: '.EDU', labelEn: 'Have .edu Email', labelBn: 'ভার্সিটির .edu ইমেইল আছে', subEn: 'Unlocks GitHub Student Pack, Notion Plus & Figma Pro', subBn: 'GitHub Student Pack, Notion Plus ও Figma Pro আনলক করে' },
          { val: 'any', badge: 'ALL', labelEn: 'Any Free Tier', labelBn: 'যেকোনো ফ্রি টিয়ার', subEn: 'Best overall combination across all verified free tiers', subBn: 'সব ভেরিফায়েড ফ্রি টিয়ারের সেরা কম্বিনেশন' }
        ]
      }
    ] as const;
