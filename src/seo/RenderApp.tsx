import { renderToString } from 'react-dom/server';
import App from '../App';

export function renderPrerenderedApp(): string {
  return renderToString(<App />);
}
