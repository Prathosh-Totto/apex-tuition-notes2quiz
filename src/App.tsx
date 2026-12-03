/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  BookOpen, Sparkles, CheckCircle2, AlertCircle, RefreshCw, 
  Copy, Check, Award, Clock, ArrowRight, HelpCircle, 
  Bookmark, ChevronRight, Moon, Sun, Trash2, GraduationCap, FileText, Globe, Users
} from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface StudySet {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  summaryBullets: string[];
  parentProgressNote: string;
  questions: Question[];
  createdAt: string;
  notesSnippet: string;
}

const PRESET_SAMPLES = [
  {
    subject: "Biology",
    gradeLevel: "High School",
    title: "Photosynthesis & Cellular Respiration",
    notes: "Photosynthesis is the process by which plants convert light energy into chemical energy. It occurs in chloroplasts and consists of light-dependent reactions and the Calvin cycle. Oxygen is released as a byproduct. Cellular respiration is the reverse process where glucose and oxygen are converted into ATP, carbon dioxide, and water in mitochondria. Both cycles are crucial for maintaining atmospheric oxygen and carbon dioxide balance."
  },
  {
    subject: "Physics",
    gradeLevel: "High School",
    title: "Newton's Laws of Motion",
    notes: "Sir Isaac Newton formulated three fundamental laws of motion. First law: An object at rest stays at rest and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force (inertia). Second law: Force equals mass times acceleration (F = ma). Third law: For every action, there is an equal and opposite reaction. These principles govern classical mechanics."
  },
  {
    subject: "Mathematics",
    gradeLevel: "Middle School",
    title: "Quadratic Equations & Parabolas",
    notes: "A quadratic equation is a second-order polynomial equation in a single variable x, written in standard form as ax^2 + bx + c = 0, where a does not equal 0. The solutions to this equation can be found using the quadratic formula: x = (-b ± √(b^2 - 4ac)) / 2a. The graph of a quadratic function is a parabola, which opens upward if a > 0 and downward if a < 0. The vertex represents the maximum or minimum point."
  },
  {
    subject: "History",
    gradeLevel: "High School",
    title: "Causes of World War II",
    notes: "World War II (1939–1945) was caused by several compounding factors: the harsh terms of the Treaty of Versailles which crippled Germany's economy and morale, the rise of totalitarian fascism in Germany (Adolf Hitler) and Italy (Benito Mussolini), Japanese imperial expansion in Asia, and the failure of the League of Nations to enforce international peace. The immediate catalyst was Germany's invasion of Poland on September 1, 1939."
  }
];

const TRANSLATIONS = {
  English: {
    brandTitle: "Apex Tuition",
    brandSubtitle: "AI Study Hub",
    navSummarizer: "Note Summarizer",
    navSamples: "Sample Library",
    navSaved: "Saved Notes",
    startStudying: "Start Studying",
    heroBadge: "Powered by Gemini AI",
    heroTitle: "Turn Your Class Notes Into Mastery",
    heroDesc: "Paste your lecture notes below to instantly generate a concise 5-bullet summary and 5 interactive multiple-choice practice questions with instant feedback.",
    sampleLibraryTitle: "Try a Sample Study Set",
    sampleHint: "Click any card to test instantly",
    loadSample: "Load sample",
    noteInputTitle: "Note Input",
    subjectLabel: "Subject",
    gradeLabel: "Academic Level",
    pasteLabel: "Paste Class Notes (Min 10 characters)",
    pastePlaceholder: "Paste your lecture notes, textbook excerpt, or study outline here...",
    generateBtn: "Generate Summary & Quiz",
    generatingBtn: "Generating Study Set with Gemini...",
    readyTitle: "Ready for Your Study Session",
    readyDesc: "Paste your notes on the left or select a sample preset above, then click Generate to create your personalized summary and practice quiz.",
    analyzingTitle: "Analyzing Notes & Crafting Quiz...",
    analyzingDesc: "Gemini is strictly analyzing notes and extracting 5 bullet takeaways and 5 practice questions.",
    summaryTab: "5-Bullet Summary",
    quizTab: "Practice Quiz (5 MCQs)",
    exportNotes: "Export Notes",
    copied: "Copied!",
    keyTakeaways: "Key Takeaways (5 Bullet Summary)",
    takeQuizBtn: "Take Practice Quiz",
    mcqTitle: "Multiple-Choice Practice Questions",
    submitQuiz: "Submit Quiz Answers",
    tryAgain: "Try Quiz Again",
    answered: "Answered",
    parentProgressBtn: "Parent Progress Note",
    parentProgressTitle: "Parent Progress Summary (3-Line Report)",
    copyParentNote: "Copy Parent Note",
    savedHistoryTitle: "Saved Notes & Quiz History",
    savedHistoryDesc: "Access your past generated summaries and practice quizzes stored locally in your browser.",
    clearHistory: "Clear All History",
    noSaved: "No saved notes yet. Generate your first study set above to save it here automatically.",
    reopenSet: "Reopen Set",
    footerText: "© 2026 Apex Tuition AI Study Companion. Empowering students worldwide."
  },
  Tamil: {
    brandTitle: "அபெக்ஸ் பயிற்சி",
    brandSubtitle: "AI படிப்பு மையம்",
    navSummarizer: "குறிப்பு சுருக்கம்",
    navSamples: "மாதிரி நூலகம்",
    navSaved: "சேமிக்கப்பட்ட குறிப்புகள்",
    startStudying: "படிக்கத் தொடங்கு",
    heroBadge: "Gemini AI மூலம் இயங்குகிறது",
    heroTitle: "உங்கள் வகுப்புக் குறிப்புகளை தேர்ச்சியாக மாற்றவும்",
    heroDesc: "சுருக்கமான 5-புள்ளி சுருக்கம் மற்றும் 5 பயிற்சி கேள்விகளை உடனடியாக உருவாக்க உங்கள் குறிப்புகளை கீழே ஒட்டவும்.",
    sampleLibraryTitle: "மாதிரி படிப்பு தொகுப்பை முயற்சிக்கவும்",
    sampleHint: "உடனே சோதிக்க எந்த அட்டையையும் சொடுக்கவும்",
    loadSample: "மாதிரியை ஏற்று",
    noteInputTitle: "குறிப்பு உள்ளீடு",
    subjectLabel: "பாடம்",
    gradeLabel: "கல்வி நிலை",
    pasteLabel: "வகுப்புக் குறிப்புகளை ஒட்டுக (குறைந்தது 10 எழுத்துகள்)",
    pastePlaceholder: "உங்கள் விரிவுரை குறிப்புகள் அல்லது பாடநூல் பகுதிகளை இங்கே ஒட்டவும்...",
    generateBtn: "சுருக்கம் & வினாடி வினா உருவாக்கு",
    generatingBtn: "ஜெமினி மூலம் உருவாக்கப்படுகிறது...",
    readyTitle: "உங்கள் படிப்பு அமர்வுக்கு தயார்",
    readyDesc: "இடதுபுறம் குறிப்புகளை ஒட்டவும் அல்லது மேலே மாதிரியைத் தேர்ந்தெடுக்கவும்.",
    analyzingTitle: "குறிப்புகளை பகுப்பாய்வு செய்து வினாடி வினா உருவாக்குகிறது...",
    analyzingDesc: "ஜெமினி குறிப்புகளை மட்டும் பகுப்பாய்வு செய்து சுருக்கம் மற்றும் வினாக்களை உருவாக்குகிறது.",
    summaryTab: "5-புள்ளி சுருக்கம்",
    quizTab: "பயிற்சி வினாடி வினா (5 MCQs)",
    exportNotes: "குறிப்புகளை ஏற்றுமதி செய்",
    copied: "நகலெடுக்கப்பட்டது!",
    keyTakeaways: "முக்கிய குறிப்புகள் (5 புள்ளி சுருக்கம்)",
    takeQuizBtn: "பயிற்சி வினாடி வினாவை எடு",
    mcqTitle: "பல தேர்வு பயிற்சி கேள்விகள்",
    submitQuiz: "வினாடி வினா பதில்களை சமர்ப்பிக்கவும்",
    tryAgain: "மீண்டும் முயற்சிக்கவும்",
    answered: "பதிலளிக்கப்பட்டது",
    parentProgressBtn: "பெற்றோர் முன்னேற்ற குறிப்பு",
    parentProgressTitle: "பெற்றோர் முன்னேற்ற சுருக்கம் (3 வரி அறிக்கை)",
    copyParentNote: "பெற்றோர் குறிப்பை நகலெடு",
    savedHistoryTitle: "சேமிக்கப்பட்ட குறிப்புகள் & வரலாறு",
    savedHistoryDesc: "உங்கள் உலாவியில் சேமிக்கப்பட்ட கடந்த கால சுருக்கங்கள் மற்றும் வினாடி வினாக்களை அணுகவும்.",
    clearHistory: "அனைத்து வரலாற்றையும் நீக்கு",
    noSaved: "சேமிக்கப்பட்ட குறிப்புகள் இல்லை. மேலே புதிய குறிப்புகளை உருவாக்கவும்.",
    reopenSet: "மீண்டும் திற",
    footerText: "© 2026 அபெக்ஸ் பயிற்சி மையம். மாணவர்களை மேம்படுத்துதல்."
  }
};

export default function App() {
  const [language, setLanguage] = useState<"English" | "Tamil">("English");
  const t = TRANSLATIONS[language];

  const [notes, setNotes] = useState("");
  const [subject, setSubject] = useState("General");
  const [gradeLevel, setGradeLevel] = useState("High School");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");
  
  // Current study set result
  const [currentSet, setCurrentSet] = useState<StudySet | null>(null);
  const [activeTab, setActiveTab] = useState<"summary" | "quiz">("summary");

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);
  const [score, setScore] = useState(0);

  // UI helpers
  const [copied, setCopied] = useState(false);
  const [parentCopied, setParentCopied] = useState(false);
  const [showParentModal, setShowParentModal] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [savedSets, setSavedSets] = useState<StudySet[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("apex_tuition_sets");
      if (stored) {
        setSavedSets(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }

    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleGenerate = async () => {
    setError("");
    setWarning("");

    if (!notes || notes.trim().length < 10) {
      setWarning(
        language === "Tamil"
          ? "தயவுசெய்து குறிப்புகளை உருவாக்க குறைந்தபட்சம் 10 எழுத்துகளை உள்ளிடவும்."
          : "Please enter at least 10 characters of class notes before generating study materials."
      );
      return;
    }

    setLoading(true);
    setCurrentSet(null);
    setSelectedAnswers({});
    setSubmittedQuiz(false);

    try {
      const res = await fetch("/api/generate-notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes, subject, gradeLevel, language }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate study materials.");
      }

      const newStudySet: StudySet = {
        id: Date.now().toString(),
        title: data.title || `${subject} Study Set`,
        subject,
        gradeLevel,
        summaryBullets: data.summaryBullets || [],
        parentProgressNote: data.parentProgressNote || "Student reviewed class notes and completed practice questions successfully.",
        questions: data.questions || [],
        createdAt: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        notesSnippet: notes.slice(0, 100) + "..."
      };

      setCurrentSet(newStudySet);
      setActiveTab("summary");

      const updatedHistory = [newStudySet, ...savedSets.filter(s => s.id !== newStudySet.id)];
      setSavedSets(updatedHistory);
      localStorage.setItem("apex_tuition_sets", JSON.stringify(updatedHistory));

    } catch (err: any) {
      setError(err.message || "An error occurred while generating study aids.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPreset = (preset: typeof PRESET_SAMPLES[0]) => {
    setNotes(preset.notes);
    setSubject(preset.subject);
    setGradeLevel(preset.gradeLevel);
    setWarning("");
    setError("");
  };

  const handleAnswerSelect = (questionId: number, optionIndex: number) => {
    if (submittedQuiz) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleQuizSubmit = () => {
    if (!currentSet) return;
    let correctCount = 0;
    currentSet.questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    setScore(correctCount);
    setSubmittedQuiz(true);
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmittedQuiz(false);
    setScore(0);
  };

  const copyToClipboard = () => {
    if (!currentSet) return;
    const text = `# ${currentSet.title}\n\n## Summary:\n${currentSet.summaryBullets.map((b, i) => `${i+1}. ${b}`).join('\n')}\n\n## Quiz:\n${currentSet.questions.map((q, i) => `Q${i+1}: ${q.question}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const copyParentNoteToClipboard = () => {
    if (!currentSet) return;
    navigator.clipboard.writeText(currentSet.parentProgressNote);
    setParentCopied(true);
    setTimeout(() => setParentCopied(false), 2500);
  };

  const loadSavedSet = (set: StudySet) => {
    setCurrentSet(set);
    setSubject(set.subject);
    setGradeLevel(set.gradeLevel);
    setActiveTab("summary");
    setSelectedAnswers({});
    setSubmittedQuiz(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteSavedSet = (id: string) => {
    const updated = savedSets.filter(s => s.id !== id);
    setSavedSets(updated);
    localStorage.setItem("apex_tuition_sets", JSON.stringify(updated));
    if (currentSet?.id === id) {
      setCurrentSet(null);
    }
  };

  const clearHistory = () => {
    setSavedSets([]);
    localStorage.removeItem("apex_tuition_sets");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 flex flex-col font-sans">
      
      {/* Top Bar Contract (3 zones) */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between gap-8">
        {/* Zone 1: Wordmark */}
        <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">{t.brandTitle}</span>
            <span className="hidden sm:inline-block ml-2 text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">{t.brandSubtitle}</span>
          </div>
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#generator" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap shrink-0">{t.navSummarizer}</a>
          <a href="#presets" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap shrink-0">{t.navSamples}</a>
          <a href="#saved-history" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5">
            <Bookmark className="w-4 h-4" /> {t.navSaved} ({savedSets.length})
          </a>
        </nav>

        {/* Zone 3: Primary Action / Bilingual Toggle / Dark Mode */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Bilingual Switch */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setLanguage("English")}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                language === "English"
                  ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage("Tamil")}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                language === "Tamil"
                  ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
              }`}
            >
              தமிழ்
            </button>
          </div>

          <button
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
            className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#generator"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-500 transition-colors shadow-sm whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" /> {t.startStudying}
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* Hero Banner */}
        <section className="text-center space-y-4 max-w-3xl mx-auto py-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" /> {t.heroBadge}
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white text-wrap">
            {t.heroTitle}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            {t.heroDesc}
          </p>
        </section>

        {/* Preset Samples Bar */}
        <section id="presets" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t.sampleLibraryTitle}
            </h2>
            <span className="text-xs text-slate-400">{t.sampleHint}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PRESET_SAMPLES.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectPreset(preset)}
                className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all shadow-sm hover:shadow-md group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">{preset.subject}</span>
                    <span className="text-xs text-slate-400">{preset.gradeLevel}</span>
                  </div>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                    {preset.title}
                  </h3>
                </div>
                <div className="mt-3 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <span>{t.loadSample}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Note Generator Workspace */}
        <section id="generator" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Form Column */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> {t.noteInputTitle}
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {notes.length} chars
              </span>
            </div>

            {/* Subject & Grade Selectors */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t.subjectLabel}</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="General">General</option>
                  <option value="Biology">Biology</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="History">History</option>
                  <option value="Literature">Literature</option>
                  <option value="Computer Science">Computer Science</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t.gradeLabel}</label>
                <select
                  value={gradeLevel}
                  onChange={(e) => setGradeLevel(e.target.value)}
                  className="w-full text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Middle School">Middle School</option>
                  <option value="High School">High School</option>
                  <option value="College / University">College</option>
                  <option value="Exam Prep">Exam Prep</option>
                </select>
              </div>
            </div>

            {/* Textarea */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                {t.pasteLabel}
              </label>
              <textarea
                rows={8}
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  if (warning) setWarning("");
                }}
                placeholder={t.pastePlaceholder}
                className="w-full text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 p-4 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none font-mono"
              />
            </div>

            {warning && (
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                <div>
                  <span className="font-semibold">Notice:</span> {warning}
                </div>
              </div>
            )}

            {error && (
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                <div>
                  <span className="font-semibold">Error:</span> {error}
                </div>
              </div>
            )}

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all shadow-md shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>{t.generatingBtn}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>{t.generateBtn}</span>
                </>
              )}
            </button>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-7 space-y-6">
            {!currentSet && !loading && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t.readyTitle}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  {t.readyDesc}
                </p>
              </div>
            )}

            {loading && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-16 text-center space-y-6">
                <div className="relative w-16 h-16 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-200 dark:border-indigo-900 animate-pulse"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t.analyzingTitle}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.analyzingDesc}</p>
                </div>
              </div>
            )}

            {currentSet && !loading && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden space-y-0">
                
                {/* Header of Result */}
                <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 dark:bg-slate-800/50">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
                      <span>{currentSet.subject}</span>
                      <span>·</span>
                      <span>{currentSet.gradeLevel}</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">{currentSet.title}</h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    {/* Parent Progress Note Button */}
                    <button
                      onClick={() => setShowParentModal(true)}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 transition-colors flex items-center gap-1.5"
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>{t.parentProgressBtn}</span>
                    </button>

                    <button
                      onClick={copyToClipboard}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center gap-1.5"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? t.copied : t.exportNotes}</span>
                    </button>
                  </div>
                </div>

                {/* Tab Switcher */}
                <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50 p-1.5 gap-2">
                  <button
                    onClick={() => setActiveTab("summary")}
                    className={`flex-1 py-2.5 px-4 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                      activeTab === "summary"
                        ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <BookOpen className="w-4 h-4" /> {t.summaryTab}
                  </button>

                  <button
                    onClick={() => setActiveTab("quiz")}
                    className={`flex-1 py-2.5 px-4 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                      activeTab === "quiz"
                        ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <Award className="w-4 h-4" /> {t.quizTab}
                  </button>
                </div>

                {/* Tab Content: Summary */}
                {activeTab === "summary" && (
                  <div className="p-6 space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {t.keyTakeaways}
                      </h3>
                      <ul className="space-y-3">
                        {currentSet.summaryBullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
                            <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                      <button
                        onClick={() => setActiveTab("quiz")}
                        className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors flex items-center gap-2"
                      >
                        <span>{t.takeQuizBtn}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Tab Content: Quiz */}
                {activeTab === "quiz" && (
                  <div className="p-6 space-y-8">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {t.mcqTitle}
                      </h3>
                      {submittedQuiz && (
                        <div className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                          Score: {score} / {currentSet.questions.length} ({Math.round((score / currentSet.questions.length) * 100)}%)
                        </div>
                      )}
                    </div>

                    <div className="space-y-6">
                      {currentSet.questions.map((q, qIndex) => {
                        const selectedOption = selectedAnswers[q.id];
                        const isCorrect = selectedOption === q.correctAnswer;

                        return (
                          <div key={q.id} className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-4">
                            <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100 flex items-start gap-2">
                              <span className="text-indigo-600 dark:text-indigo-400 shrink-0">Q{qIndex + 1}.</span>
                              <span>{q.question}</span>
                            </h4>

                            <div className="space-y-2 pl-5">
                              {q.options.map((option, optIdx) => {
                                let optionStyle = "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-400";
                                
                                if (submittedQuiz) {
                                  if (optIdx === q.correctAnswer) {
                                    optionStyle = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-medium";
                                  } else if (selectedOption === optIdx) {
                                    optionStyle = "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";
                                  }
                                } else if (selectedOption === optIdx) {
                                  optionStyle = "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200";
                                }

                                return (
                                  <button
                                    key={optIdx}
                                    onClick={() => handleAnswerSelect(q.id, optIdx)}
                                    disabled={submittedQuiz}
                                    className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition-all flex items-center justify-between ${optionStyle}`}
                                  >
                                    <div className="flex items-center gap-3">
                                      <span className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center text-xs font-bold shrink-0">
                                        {String.fromCharCode(65 + optIdx)}
                                      </span>
                                      <span>{option}</span>
                                    </div>
                                    {submittedQuiz && optIdx === q.correctAnswer && (
                                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>

                            {submittedQuiz && (
                              <div className={`mt-3 p-3 rounded-lg text-xs ${isCorrect ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200'}`}>
                                <span className="font-semibold">Explanation: </span> {q.explanation}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                      {!submittedQuiz ? (
                        <button
                          onClick={handleQuizSubmit}
                          disabled={Object.keys(selectedAnswers).length === 0}
                          className="px-6 py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-xs"
                        >
                          {t.submitQuiz}
                        </button>
                      ) : (
                        <button
                          onClick={handleResetQuiz}
                          className="px-6 py-3 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors text-xs flex items-center gap-2"
                        >
                          <RefreshCw className="w-4 h-4" /> {t.tryAgain}
                        </button>
                      )}

                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {t.answered} {Object.keys(selectedAnswers).length} / {currentSet.questions.length}
                      </span>
                    </div>

                  </div>
                )}

              </div>
            )}
          </div>

        </section>

        {/* Saved Notes History Panel at Bottom */}
        <section id="saved-history" className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> {t.savedHistoryTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.savedHistoryDesc}
              </p>
            </div>
            {savedSets.length > 0 && (
              <button
                onClick={clearHistory}
                className="px-3 py-1.5 text-xs font-medium text-rose-600 hover:text-rose-700 bg-rose-50 dark:bg-rose-950/40 rounded-lg transition-colors flex items-center gap-1.5 w-fit"
              >
                <Trash2 className="w-3.5 h-3.5" /> {t.clearHistory}
              </button>
            )}
          </div>

          {savedSets.length === 0 ? (
            <div className="text-center py-10 text-slate-400 space-y-2">
              <Bookmark className="w-10 h-10 mx-auto opacity-30" />
              <p className="text-sm">{t.noSaved}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedSets.map((set) => (
                <div
                  key={set.id}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-indigo-600 dark:text-indigo-400">{set.subject}</span>
                      <span>{set.createdAt}</span>
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                      {set.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {set.notesSnippet}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between gap-2">
                    <button
                      onClick={() => loadSavedSet(set)}
                      className="px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors flex items-center gap-1"
                    >
                      <span>{t.reopenSet}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSavedSet(set.id);
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/50"
                      title="Delete saved set"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>

      {/* Parent Progress Note Modal */}
      {showParentModal && currentSet && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{t.parentProgressTitle}</h3>
              </div>
              <button
                onClick={() => setShowParentModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm font-semibold"
              >
                ✕
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
              <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Apex Tuition Center - Parent Update</p>
              <div className="text-sm text-slate-800 dark:text-slate-200 font-mono whitespace-pre-line leading-relaxed">
                {currentSet.parentProgressNote}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={copyParentNoteToClipboard}
                className="px-4 py-2.5 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors text-xs flex items-center gap-2"
              >
                {parentCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{parentCopied ? t.copied : t.copyParentNote}</span>
              </button>

              <button
                onClick={() => setShowParentModal(false)}
                className="px-4 py-2.5 rounded-xl font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition-colors text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 text-center text-xs text-slate-500 dark:text-slate-400 mt-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            <span className="font-bold text-slate-900 dark:text-white">Apex Tuition Center</span>
          </div>
          <p>{t.footerText}</p>
        </div>
      </footer>

    </div>
  );
}
