import React, { useState } from 'react';
import { DJANGO_FILES, DjangoFile } from '../data/djangoSourceCode';
import { 
  Folder, 
  FileCode, 
  Copy, 
  Check, 
  Terminal, 
  Download, 
  Code2, 
  Layers, 
  Sparkles, 
  ShieldCheck,
  CheckCircle2,
  Play
} from 'lucide-react';

export const DjangoCodeExplorerPage: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<DjangoFile>(DJANGO_FILES[0]);
  const [copied, setCopied] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredFiles = filterCategory === 'all' 
    ? DJANGO_FILES 
    : DJANGO_FILES.filter(f => f.category === filterCategory);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <Terminal className="w-4 h-4" />
          <span>Django 5.0 Architecture & Codebase</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-cinzel text-white">
          Python Django Backend Source
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-light">
          Complete, production-ready Django project architecture, SQLite ORM database models, Crispy Bootstrap 5 forms, admin registrations, and view controllers.
        </p>
      </div>

      {/* Terminal Quick Setup Guide Box */}
      <div className="glass-panel p-6 rounded-3xl border border-neutral-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold font-cinzel text-amber-400 uppercase tracking-wider">
            <Play className="w-4 h-4 fill-amber-400" />
            <span>How to run this Django project locally (PowerShell / Bash)</span>
          </div>
          <span className="text-[11px] font-mono text-neutral-500">Python 3.10+ & Django 5.0</span>
        </div>

        <div className="bg-[#050608] border border-neutral-800/90 rounded-2xl p-4 font-mono text-xs text-neutral-300 space-y-2 overflow-x-auto">
          <div className="text-neutral-500"># 1. Create and activate virtual environment</div>
          <div className="text-emerald-400">python -m venv env</div>
          <div className="text-emerald-400">.\env\Scripts\Activate.ps1 <span className="text-neutral-500"># On Windows PowerShell</span></div>
          
          <div className="text-neutral-500 pt-2"># 2. Install dependencies</div>
          <div className="text-emerald-400">pip install -r requirements.txt</div>

          <div className="text-neutral-500 pt-2"># 3. Apply database migrations & seed models</div>
          <div className="text-emerald-400">python manage.py makemigrations</div>
          <div className="text-emerald-400">python manage.py migrate</div>

          <div className="text-neutral-500 pt-2"># 4. Create superuser administrator</div>
          <div className="text-emerald-400">python manage.py createsuperuser</div>

          <div className="text-neutral-500 pt-2"># 5. Start development server</div>
          <div className="text-amber-300">python manage.py runserver</div>
        </div>
      </div>

      {/* Code Explorer Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left File Tree (4 Cols) */}
        <div className="lg:col-span-4 glass-panel p-5 rounded-3xl border border-neutral-800 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Project Structure</span>
            </span>
            <span className="text-[11px] text-neutral-500">{filteredFiles.length} files</span>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 pb-2">
            {['all', 'core', 'gallery', 'bookings', 'accounts', 'templates', 'config'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                  filterCategory === cat
                    ? 'bg-amber-500 text-black'
                    : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* File List */}
          <div className="space-y-1 max-h-[500px] overflow-y-auto pr-1">
            {filteredFiles.map((file) => (
              <button
                key={file.path}
                onClick={() => setSelectedFile(file)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs flex items-center justify-between transition-all ${
                  selectedFile.path === file.path
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-semibold'
                    : 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <FileCode className="w-4 h-4 shrink-0 text-amber-400" />
                  <span className="truncate">{file.path}</span>
                </div>
                <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-neutral-900 text-neutral-500 font-mono">
                  {file.language}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Code Viewer (8 Cols) */}
        <div className="lg:col-span-8 glass-panel rounded-3xl border border-neutral-800 overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="px-6 py-4 bg-neutral-900/90 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <span className="text-xs font-mono text-neutral-300 font-semibold">
                {selectedFile.path}
              </span>
            </div>

            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs text-neutral-300 font-medium flex items-center gap-1.5 transition-colors border border-neutral-700"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          {/* Code Text Area */}
          <div className="p-6 bg-[#08090b] overflow-x-auto max-h-[600px] overflow-y-auto">
            <pre className="text-xs font-mono leading-relaxed text-neutral-300 selection:bg-amber-500/30">
              <code>{selectedFile.code}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
