export type ThemeId = 'incredible-india' | 'royal-midnight';

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  hindiLabel: string;
  description: string;
  isDark: boolean;
}
