declare module 'react-syntax-highlighter' {
  import * as React from 'react';

  interface SyntaxHighlighterProps {
    language?: string;
    style?: any;
    PreTag?: string | React.ComponentType<any>;
    children: React.ReactNode;
    [key: string]: any;
  }

  export const Prism: React.FC<SyntaxHighlighterProps>;
  export default Prism;
}

declare module 'remark-gfm' {
  const remarkGfm: any;
  export default remarkGfm;
}
