declare const lucide: {
  createIcons: (options?: any) => void;
};

declare const Peer: any;
declare const QRCode: any;
declare const google: any;
declare const katex: {
  render: (tex: string, element: HTMLElement, options?: any) => void;
  renderToString: (tex: string, options?: any) => string;
};
declare const renderMathInElement: (element: HTMLElement, options?: any) => void;
declare const pdfjsLib: any;

interface Window {
  __DEVICE_ENV__?: 'mob' | 'pc';
  __DEVICE_NAME__?: string;
  [key: string]: any;
}
