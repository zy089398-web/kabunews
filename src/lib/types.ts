export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  publishedAt: string;
};

export type AnalysisResult = {
  summary: string;
  impact: 'positive' | 'negative' | 'neutral';
  points: string[];
  advice: string;
};
