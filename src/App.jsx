import { PaletteProvider } from './context/PaletteContext';
import Toolbar from './components/Toolbar/Toolbar';
import PaletteEditor from './components/PaletteEditor/PaletteEditor';
import ImageUpload from './components/ImageUpload/ImageUpload';
import ExportPanel from './components/ExportPanel/ExportPanel';
import PaletteManager from './components/PaletteManager/PaletteManager';
import LivePreview from './components/LivePreview/LivePreview';
import './App.css';

export default function App() {
  return (
    <PaletteProvider>
      <div className="app">
        <Toolbar />
        <main className="app-main">
          <div className="app-left">
            <PaletteEditor />
            <ImageUpload />
            <ExportPanel />
            <PaletteManager />
          </div>
          <div className="app-right">
            <LivePreview />
          </div>
        </main>
      </div>
    </PaletteProvider>
  );
}
