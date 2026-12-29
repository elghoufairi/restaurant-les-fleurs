import type { ModelViewerElement } from '@google/model-viewer';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<
        React.HTMLAttributes<ModelViewerElement>,
        ModelViewerElement
      > & {
        src?: string;
        'ios-src'?: string;
        poster?: string;
        alt?: string;
        'camera-controls'?: boolean;
        'touch-action'?: string;
        'camera-orbit'?: string;
        'min-camera-orbit'?: string;
        'max-camera-orbit'?: string;
        'orbit-sensitivity'?: string;
        'shadow-intensity'?: string;
        exposure?: string;
        ar?: boolean;
        'ar-modes'?: string;
        'ar-scale'?: string;
        'ar-placement'?: string;
        loading?: string;
        reveal?: string;
        'auto-rotate'?: boolean | string;
      };
    }
  }
}
