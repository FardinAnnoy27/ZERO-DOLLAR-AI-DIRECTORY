export type Language = 'en' | 'bn';
export type Currency = 'USD' | 'BDT';
export type Category = 'coding' | 'research' | 'writing' | 'design' | 'media' | 'audio' | 'student';

export interface PaidReplacement {
  name: string;
  monthlyUsd: number;
}

export interface AiTool {
  id: string;
  name: string;
  url: string;
  category: Category;
  noCard: boolean;
  eduOnly: boolean;
  verifiedDate: string;
  freeQuotaEn: string;
  freeQuotaBn: string;
  replacesPaid: PaidReplacement;
  proTipEn: string;
  proTipBn: string;
  promptTitle: string;
  promptText: string;
}

export interface PaidSubscription {
  id: string;
  name: string;
  monthlyUsd: number;
  replacementIds: string[];
  summaryEn: string;
  summaryBn: string;
}

export interface CatalogManifest {
  tools: number;
  paidSubscriptions: number;
  comboRecipes: number;
  quotaHacks: number;
  realityRows: number;
  quizSteps: number;
  source: string;
}
