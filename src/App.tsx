import { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { generatePalette, generateTints, harmonies, hexToHSL } from './lib/color';
import type { HarmonyType } from './lib/color';

function App() {
  const [baseColor, setBaseColor] = useState('#3b82f6');
  const [harmony, setHarmony] = useState<HarmonyType>('complementary');
  const [copied, setCopied] = useState<string | null>(null);

  const hsl = useMemo(() => hexToHSL(baseColor), [baseColor]);
  const palette = useMemo(() => generatePalette(baseColor, harmony), [baseColor, harmony]);
  const tints = useMemo(() => generateTints(baseColor, 9), [baseColor]);

  const handleRandom = useCallback(() => {
    const random = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setBaseColor(random);
  }, []);

  const handleCopy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 1500);
    } catch {}
  }, []);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">调色板生成</h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">从基础色生成配色方案，支持多种色彩和谐</p>
        </div>

        {/* Base color */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <input type="color" value={baseColor} onChange={(e) => setBaseColor(e.target.value)} />
              <div>
                <input type="text" value={baseColor} onChange={(e) => setBaseColor(e.target.value)}
                  className="w-24 px-2 py-1 rounded bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 text-xs font-mono text-dark-800 dark:text-dark-200 outline-none" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-dark-400">HSL:</span>
              <span className="text-xs font-mono text-dark-600 dark:text-dark-300">{hsl.h}° {hsl.s}% {hsl.l}%</span>
            </div>
            <button onClick={handleRandom} className="px-3 py-2 text-xs rounded-lg bg-primary-500 hover:bg-primary-600 text-white transition-colors">随机</button>
            <div className="flex-1" />
            <div className="flex flex-wrap gap-2">
              {harmonies.map(h => (
                <button key={h.id} onClick={() => setHarmony(h.id)}
                  className={`px-2 py-1.5 text-xs rounded ${harmony === h.id ? 'bg-accent-500 text-white' : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300'}`}
                  title={h.description}>
                  {h.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Palette */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">{harmonies.find(h => h.id === harmony)?.name} 配色</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {palette.map((color, i) => (
              <button key={i} onClick={() => handleCopy(color)}
                className="rounded-xl overflow-hidden border border-dark-200 dark:border-dark-700 hover:scale-[1.02] transition-all">
                <div className="h-20 w-full" style={{ backgroundColor: color }} />
                <div className="p-2 bg-dark-50 dark:bg-dark-900">
                  <p className="text-xs font-mono text-dark-700 dark:text-dark-300">{color.toUpperCase()}</p>
                  <p className={`text-[10px] ${copied === color ? 'text-green-500' : 'text-dark-400'}`}>
                    {copied === color ? '✓ 已复制' : '点击复制'}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tints */}
        <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
          <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">明度渐变</h3>
          <div className="flex rounded-xl overflow-hidden border border-dark-200 dark:border-dark-700">
            {tints.map((color, i) => (
              <button key={i} onClick={() => handleCopy(color)}
                className="flex-1 h-16 relative group hover:flex-[2] transition-all"
                style={{ backgroundColor: color }}>
                <span className="absolute inset-0 flex items-center justify-center text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: i < 4 ? 'white' : 'black' }}>
                  {color.toUpperCase()}
                </span>
              </button>
            ))}
          </div>
        </div>

        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            PaletteGen — 调色板生成器 ·{' '}
            <a href="https://github.com/watermelontip/palette-gen" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 transition-colors">GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
export default App;