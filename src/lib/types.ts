export type Level = "pemula" | "menengah" | "mahir";
export type QuestionType = "mcq" | "code";
export type FeedbackCategory = "laporan" | "saran";
export type FeedbackStatus = "baru" | "dibaca" | "selesai";
export type GameType = "boss" | "bugzap";

export interface TestCase {
  /** Argumen fungsi dalam bentuk JSON array, mis. "[3, 9]" */
  args: string;
  /** Nilai balik yang diharapkan dalam bentuk JSON, mis. "12" */
  expected: string;
  description?: string;
  isHidden?: boolean;
}

export type CodeLanguage = "python" | "web";

/** Tiga berkas untuk tantangan web (HTML, CSS, JavaScript). */
export interface WebFiles {
  html: string;
  css: string;
  js: string;
}

export interface CodeConfig {
  language: CodeLanguage;
  functionName: string;
  starterCode: string;
  solution?: string;
  testCases: TestCase[];
  /** Hanya untuk language "web". */
  web?: WebFiles;
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  _id: string;
  title: string;
  slug: string;
  type: QuestionType;
  difficulty: Level;
  points: number;
  prompt: string;
  explanation?: string;
  hints: string[];
  options?: QuizOption[];
  codeConfig?: CodeConfig;
  lessonSlug: string;
  isPublished?: boolean;
}

export interface Lesson {
  _id: string;
  title: string;
  slug: string;
  topic: string;
  level: Level;
  order: number;
  summary: string;
  content: string;
  estimatedMinutes: number;
  tags: string[];
}

export interface GameLevel {
  _id: string;
  title: string;
  slug: string;
  gameType: GameType;
  description: string;
  intro: string;
  config: {
    bossHp: number;
    bossSpeed: number;
    playerHp: number;
    timeLimit: number;
  };
  questionSlugs: string[];
  isPlayable: boolean;
}

export interface RoadmapNode {
  _id: string;
  title: string;
  slug: string;
  description: string;
  stage: string;
  order: number;
  prerequisites: string[];
  skills: string[];
  resources: { label: string; url: string }[];
}

export interface FeedbackItem {
  _id: string;
  name: string;
  email?: string;
  category: FeedbackCategory;
  message: string;
  pagePath?: string;
  status: FeedbackStatus;
  createdAt: string;
}

export interface SiteStats {
  lessons: number;
  questions: number;
  games: number;
  roadmapStages: number;
}
