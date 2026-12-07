import { PrototypeFrame } from './components/PrototypeFrame';
import { catalogManifest } from './data/catalog';

export function App() {
  // Keyboard shortcuts and localStorage belong to the prototype document.
  // Keeping a second controller in the React host causes duplicate toggles.
  return <PrototypeFrame source={catalogManifest.source} />;
}
