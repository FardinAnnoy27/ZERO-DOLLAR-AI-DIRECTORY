import { memo } from 'react';

interface PrototypeFrameProps { source: string; }

function PrototypeFrameView({ source }: PrototypeFrameProps) {
  // Keep the embedded document exactly viewport-sized. Expanding this iframe
  // to the prototype body's scrollHeight makes fixed overlays use the entire
  // page as their containing viewport instead of the browser viewport.
  return <iframe src={`/${source}`} title="$0 AI Stack" className="prototype-frame" />;
}

// The legacy document owns all imperative DOM nodes and event listeners.
// Never let a React parent render pass replace that document while it is live.
export const PrototypeFrame = memo(PrototypeFrameView, () => true);
