export type PageId =
  | 'home'
  | 'lacroix'
  | 'windsupport'
  | 'fms'
  | 'formation'
  | 'engagements'
  | 'recommandations'
  | 'contact';

export type Language = 'fr' | 'en';

export interface LightboxMedia {
  src: string;
  alt: string;
  caption: string;
  subtitle?: string;
}
