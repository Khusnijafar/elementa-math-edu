export type Lang = 'id' | 'en';
export type Theme = 'light' | 'dark';

export interface BiText {
  id: string;
  en: string;
}

export type StatementKind =
  | 'axiom'
  | 'definition'
  | 'theorem'
  | 'lemma'
  | 'principle'
  | 'pedagogy'
  | 'misconception';

export interface FormalStatement {
  id: string;
  kind: StatementKind;
  code: string;
  title: BiText;
  statement: BiText;
  intuition?: BiText;
  proof?: BiText[];
  pedagogicalTip?: BiText;
  tags: string[];
}

export interface WorkedExample {
  id: string;
  code: string;
  title: BiText;
  problem: BiText;
  strategy: BiText;
  steps: BiText[];
  takeaway: BiText;
}

export interface VideoLecture {
  id: string;
  youtubeId: string;
  title: string;
  channel: string;
  institution?: string;
  duration: string;
  style: 'MIT 6.042J Lecture' | 'University Proof Tutorial' | 'Foundations & Paradox' | 'Visual Intuition';
  summary: BiText;
  focusPoints: BiText[];
}

export interface ProblemItem {
  id: string;
  code: string;
  difficulty: 'Core' | 'Honors' | 'Challenge';
  category: 'Proof & Rigor' | 'Conceptual & MER' | 'Construction';
  source: string;
  prompt: BiText;
  hint: BiText;
  solution: BiText[];
}

export type LabType = 'logic-wason' | 'venn-algebra' | 'bijection-cantor';

export interface CourseSection {
  id: string;
  number: string;
  roman: string;
  title: BiText;
  subtitle: BiText;
  estimatedMinutes: number;
  weeksLabel: BiText;
  unitTag: BiText;
  references: string[];
  objectives: BiText[];
  overview: BiText[];
  statements: FormalStatement[];
  workedExamples: WorkedExample[];
  labId?: LabType;
  videos: VideoLecture[];
  problems: ProblemItem[];
}

export interface GlossaryEntry {
  id: string;
  termEn: string;
  termId: string;
  symbol?: string;
  sectionId: string;
  definition: BiText;
}

export interface RoadmapCourse {
  code: string;
  semester: number;
  credits: number;
  track: 'Mathematics Core' | 'Math Education (MER/PCK)' | 'Applied & Computing';
  status: 'active' | 'planned';
  title: BiText;
  benchmark: string;
  description: BiText;
}

export interface CurriculumWeek {
  week: number;
  topic: BiText;
  sectionId?: string;
  milestone?: 'midterm' | 'final';
}
