import { renderToString } from 'react-dom/server';
import App from '../App';
import type { Language } from '../types/restaurant';

export function renderPrerenderedApp(language: Language = 'fr'): string {
  return renderToString(<App initialLanguage={language} />);
}
