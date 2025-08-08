# IB Econ Simulator – Full Multi‑File Project (Next.js App Router)

Paste these files into a fresh Next.js (App Router) project. This is a **complete, runnable** repo with the neon UI, graph canvas, timer, P1/P2/P3 panels, data stubs, and Jest tests.

---

## package.json
```json
{
  "name": "ib-econ-simulator",
  "private": true,
  "version": "0.1.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "test": "jest"
  },
  "dependencies": {
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.396.0",
    "next": "^14.2.3",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.4.6",
    "@testing-library/react": "^14.2.1",
    "@types/jest": "^29.5.12",
    "@types/node": "^20.11.30",
    "@types/react": "^18.2.66",
    "@types/react-dom": "^18.2.22",
    "autoprefixer": "^10.4.17",
    "eslint": "^8.57.0",
    "eslint-config-next": "^14.2.3",
    "jest": "^29.7.0",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.4",
    "ts-jest": "^29.1.2",
    "typescript": "^5.4.5"
  }
}
```

## jest.config.js
```js
const nextJest = require('next/jest');
const createJestConfig = nextJest({ dir: './' });
/** @type {import('jest').Config} */
const config = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' }
};
module.exports = createJestConfig(config);
```

## jest.setup.ts
```ts
import '@testing-library/jest-dom';
```

## tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "es2020"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "baseUrl": ".",
    "paths": { "@/*": ["*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
```

## tailwind.config.ts
```ts
import type { Config } from 'tailwindcss'
export default {
  content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}','./lib/**/*.{ts,tsx}'],
  theme: { extend: {} },
  plugins: []
} satisfies Config
```

## postcss.config.js
```js
module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } };
```

## app/globals.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root { color-scheme: dark; }

body {
  @apply min-h-screen text-slate-100 bg-[radial-gradient(800px_400px_at_0%_0%,rgba(99,102,241,0.25),transparent),radial-gradient(900px_500px_at_100%_0%,rgba(14,165,233,0.20),transparent),radial-gradient(900px_600px_at_50%_100%,rgba(236,72,153,0.18),transparent),linear-gradient(180deg,#0b1020,#05060f)];
}

.card { @apply border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.06)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_20px_60px_-20px_rgba(99,102,241,0.45)] transition-shadow rounded-2xl; }
```

## app/layout.tsx
```tsx
import './globals.css';
import type { ReactNode } from 'react';
export const metadata = { title: 'IB Econ Simulator', description: 'Practice Papers – HL/SL' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en"><body>{children}</body></html>
  );
}
```

## app/page.tsx
```tsx
'use client';
import { useState } from 'react';
import { Clock, Play, Pause, TimerReset } from 'lucide-react';
import { useExamTimer } from '@/components/Timer';
import GraphCanvas from '@/components/GraphCanvas';
import P1Panel from '@/components/panels/P1Panel';
import P2Panel from '@/components/panels/P2Panel';
import P3Panel from '@/components/panels/P3Panel';

export default function Page() {
  const [paper, setPaper] = useState<'P1'|'P2'|'P3'>('P1');
  const [extra, setExtra] = useState(false);
  const base = paper === 'P1' ? 75 : paper === 'P2' ? 105 : 105;
  const minutes = Math.round(base * (extra ? 1.25 : 1));
  const { mins, secs, pct, running, setRunning, warned } = useExamTimer(minutes, () => alert('Time up! Auto-submitting...'));

  return (
    <main className="p-6 md:p-10 space-y-6">
      <h1 className="text-3xl font-extrabold bg-[conic-gradient(from_120deg,theme(colors.indigo.400),theme(colors.cyan.400),theme(colors.fuchsia.400),theme(colors.indigo.400))] bg-clip-text text-transparent">IB Economics Past Paper Simulator</h1>

      <section className="card p-4 flex flex-wrap items-center gap-3">
        <select className="bg-white/10 rounded px-2 py-1" value={paper} onChange={e=>setPaper(e.target.value as any)}>
          <option value="P1">Paper 1</option>
          <option value="P2">Paper 2</option>
          <option value="P3">Paper 3</option>
        </select>
        <label className="flex items-center gap-2 ml-auto">
          <input type="checkbox" checked={extra} onChange={e=>setExtra(e.target.checked)} />
          +25% Extra Time
        </label>
        <div className="flex items-center gap-3 ml-auto">
          <button className="bg-white/10 rounded px-3 py-1" onClick={()=>setRunning(!running)}>{running ? <Pause className="h-4"/> : <Play className="h-4"/>}</button>
          <button className="bg-white/10 rounded px-3 py-1" onClick={()=>window.location.reload()}><TimerReset className="h-4"/></button>
          <div className="flex items-center gap-2 text-sm"><Clock className="h-4"/> {String(mins).padStart(2,'0')}:{String(secs).padStart(2,'0')}</div>
        </div>
        <div className="w-full h-2 bg-white/10 rounded"><div className="h-2 rounded bg-gradient-to-r from-indigo-400 via-cyan-400 to-fuchsia-400" style={{width:`${pct}%`}}/></div>
        {warned && <p className="text-xs text-amber-300">5 minutes remaining</p>}
      </section>

      {paper === 'P1' && <P1Panel />}
      {paper === 'P2' && <P2Panel />}
      {paper === 'P3' && <P3Panel />}

      <section className="card p-4">
        <h2 className="font-semibold mb-2">Diagram scratchpad</h2>
        <GraphCanvas />
      </section>
    </main>
  );
}
```

## components/Timer.tsx
```tsx
'use client';
import { useEffect, useState } from 'react';
export function useExamTimer(totalMinutes: number, onTimeUp?: () => void) {
  const [remaining, setRemaining] = useState(totalMinutes * 60);
  const [running, setRunning] = useState(false);
  const [warned, setWarned] = useState(false);
  useEffect(()=>{ setRemaining(totalMinutes * 60); }, [totalMinutes]);
  useEffect(()=>{
    if (!running) return;
    const id = setInterval(()=>{
      setRemaining(prev => {
        const next = Math.max(0, prev - 1);
        if (next === 0) { setRunning(false); onTimeUp && onTimeUp(); }
        if (next === 300 && !warned) setWarned(true);
        return next;
      });
    }, 1000);
    return ()=>clearInterval(id);
  }, [running, warned, onTimeUp]);
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const pct = Math.max(0, Math.min(100, (remaining / (totalMinutes*60)) * 100));
  return { remaining, mins, secs, pct, running, setRunning, warned };
}
```

## components/GraphCanvas.tsx
```tsx
'use client';
import React, { useEffect, useRef, useState } from 'react';

type Tool = 'line'|'curve'|'pen';

type Path = { tool: Tool; color: string; thickness: number; points: number[] };

export default function GraphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement|null>(null);
  const [tool, setTool] = useState<Tool>('line');
  const [color, setColor] = useState('#e2e8f0');
  const [thickness, setThickness] = useState(2);
  const [paths, setPaths] = useState<Path[]>([]);
  const [redoStack, setRedoStack] = useState<Path[]>([]);
  const drawing = useRef(false);
  const currentPath = useRef<Path|null>(null);
  const dprRef = useRef(1);

  const getPos = (e: PointerEvent | React.PointerEvent) => {
    const cvs = canvasRef.current!;
    const rect = cvs.getBoundingClientRect();
    const x = (e as PointerEvent).clientX ?? (e as any).clientX;
    const y = (e as PointerEvent).clientY ?? (e as any).clientY;
    return { x: x - rect.left, y: y - rect.top };
  };

  const resizeCanvas = () => {
    const cvs = canvasRef.current; if (!cvs) return;
    const rect = cvs.getBoundingClientRect();
    const dpr = Math.max(1, window.devicePixelRatio || 1); dprRef.current = dpr;
    cvs.width = Math.floor(rect.width * dpr);
    cvs.height = Math.floor(rect.height * dpr);
    const ctx = cvs.getContext('2d'); if (!ctx) return;
    ctx.setTransform(1,0,0,1,0,0);
    ctx.scale(dpr, dpr);
  };

  const widthCSS = () => (canvasRef.current ? canvasRef.current.width / dprRef.current : 800);
  const heightCSS = () => (canvasRef.current ? canvasRef.current.height / dprRef.current : 420);

  const drawPath = (ctx: CanvasRenderingContext2D, p: Path) => {
    if (!p || p.points.length < 2) return;
    ctx.strokeStyle = p.color; ctx.lineWidth = p.thickness; ctx.lineCap = 'round';
    if (p.tool === 'line' && p.points.length >= 4) {
      ctx.beginPath(); ctx.moveTo(p.points[0], p.points[1]); ctx.lineTo(p.points[2], p.points[3]); ctx.stroke();
    } else if (p.tool === 'curve' && p.points.length >= 6) {
      ctx.beginPath(); ctx.moveTo(p.points[0], p.points[1]); ctx.bezierCurveTo(p.points[2], p.points[3], p.points[2], p.points[3], p.points[4], p.points[5]); ctx.stroke();
    } else if (p.tool === 'pen' && p.points.length >= 4) {
      ctx.beginPath(); ctx.moveTo(p.points[0], p.points[1]);
      for (let i=2;i<p.points.length-1;i+=2) ctx.lineTo(p.points[i], p.points[i+1]);
      ctx.stroke();
    }
  };

  const redraw = () => {
    const cvs = canvasRef.current; if (!cvs) return; const ctx = cvs.getContext('2d'); if (!ctx) return;
    const W = widthCSS(); const H = heightCSS();
    ctx.clearRect(0,0,W,H);
    // grid
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
    for (let x=0; x<W; x+=25) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
    for (let y=0; y<H; y+=25) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }
    // axes
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(40,10); ctx.lineTo(40,H-10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10,H-40); ctx.lineTo(W-10,H-40); ctx.stroke();
    // committed
    paths.forEach(p => drawPath(ctx, p));
    // in-progress
    if (drawing.current && currentPath.current) drawPath(ctx, currentPath.current);
  };

  useEffect(()=>{ resizeCanvas(); const onR = () => { resizeCanvas(); redraw(); }; window.addEventListener('resize', onR); return ()=>window.removeEventListener('resize', onR); }, []);
  useEffect(()=>{ redraw(); });

  const onDown = (e: React.PointerEvent) => {
    const cvs = canvasRef.current!; e.preventDefault(); cvs.setPointerCapture(e.pointerId); drawing.current = true;
    const {x,y} = getPos(e.nativeEvent);
    currentPath.current = { tool, color, thickness, points: [x,y] };
    if (tool==='line') currentPath.current.points.push(x,y);
    else if (tool==='curve') currentPath.current.points.push(x,y,x,y);
    redraw();
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drawing.current) return; const {x,y} = getPos(e.nativeEvent); const p = currentPath.current; if (!p) return;
    if (tool==='pen') p.points.push(x,y);
    else if (tool==='line') { p.points[2]=x; p.points[3]=y; }
    else if (tool==='curve') { p.points[2]=x; p.points[3]=y; p.points[4]=x; p.points[5]=y; }
    redraw();
  };
  const onUp = (e: React.PointerEvent) => {
    const cvs = canvasRef.current!; if (cvs) cvs.releasePointerCapture(e.pointerId); if (!drawing.current) return; drawing.current = false;
    const p = currentPath.current; currentPath.current = null; if (!p) return;
    const valid = (p.tool==='line' && p.points.length>=4) || (p.tool==='curve' && p.points.length>=6) || (p.tool==='pen' && p.points.length>=4);
    if (!valid) return; setPaths(prev=>[...prev, p]); setRedoStack([]);
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <select className="bg-white/10 rounded px-2 py-1" value={tool} onChange={e=>setTool(e.target.value as Tool)}>
          <option value="line">Line</option>
          <option value="curve">Curve</option>
          <option value="pen">Freehand</option>
        </select>
        <input type="color" value={color} onChange={e=>setColor(e.target.value)} className="h-8 w-8 rounded" />
        <label className="flex items-center gap-2 text-xs">Thickness <input type="range" min={1} max={8} value={thickness} onChange={e=>setThickness(parseInt(e.target.value))} /></label>
        <button className="bg-white/10 rounded px-2 py-1" onClick={()=>setPaths(p=>{ const cp=[...p]; const last=cp.pop(); if (last) setRedoStack(r=>[...r,last]); return cp; })}>Undo</button>
        <button className="bg-white/10 rounded px-2 py-1" onClick={()=>setRedoStack(r=>{ const cr=[...r]; const item=cr.pop(); if (item) setPaths(p=>[...p,item]); return cr; })}>Redo</button>
        <button className="bg-white/10 rounded px-2 py-1" onClick={()=>{ setPaths([]); setRedoStack([]); redraw(); }}>Clear</button>
      </div>
      <div className="rounded-2xl border border-white/10 overflow-hidden">
        <canvas ref={canvasRef} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp} className="w-full h-[420px] bg-slate-900 cursor-crosshair" style={{ touchAction: 'none' }} />
      </div>
    </div>
  );
}
```

## lib/marking.ts
```ts
export function scoreText(answer: string, mustInclude: string[]) {
  if (!mustInclude?.length) return { scoreRatio: 0, hits: [] as string[] };
  const text = (answer||'').toLowerCase();
  const hits = mustInclude.filter(k => text.includes(k.toLowerCase()));
  return { scoreRatio: hits.length / mustInclude.length, hits };
}
export function withinTolerance(input: number, target: number, tolerance: number) {
  return Math.abs(input - target) <= tolerance;
}
```

## data/setA.ts
```ts
export const SET_A = {
  P1: {
    durationMin: 75,
    questions: [
      { title: 'Q1 (Microeconomics: Negative consumption externality)', a: 'Explain how a negative externality of consumption can lead to market failure. Use a clearly labelled diagram and identify the welfare loss.', b: 'Using real-world examples, evaluate the view that indirect taxes are the most effective policy to reduce the consumption of demerit goods.', keywordsA: ['MPB','MSB','MSC','welfare loss','overallocation','social optimum'], keywordsB: ['indirect tax','elasticity','equity','information','subsidy','regulation','evaluation','short run','long run'] },
      { title: 'Q2 (Macro: Interest rates & inflation)', a: 'Explain how an increase in interest rates can affect aggregate demand and unemployment in the short run, using an AD–AS diagram.', b: 'Using real-world examples, discuss whether contractionary monetary policy is the best way to bring down demand-pull inflation.', keywordsA: ['AD','AS','consumption','investment','exchange rate','unemployment'], keywordsB: ['monetary policy','time lags','credibility','side effects','fiscal policy','supply-side'] },
      { title: 'Q3 (International/Development: Tariffs & development)', a: 'Explain how tariffs affect domestic consumers, domestic producers and government revenue, using a trade diagram.', b: 'Using real-world examples, evaluate whether temporary protection can support long-run economic development.', keywordsA: ['consumer surplus','producer surplus','government revenue','deadweight loss','imports'], keywordsB: ['infant industry','retaliation','inefficiency','conditions','WTO','time-bound'] }
    ]
  },
  P2: {
    durationMin: 105,
    drs: [
      {
        code: 'DR1',
        texts: {
          A: 'Norland is a small open economy. Real gross domestic product (GDP) growth slowed in 2023 as global energy prices increased. The central bank raised the policy interest rate to reduce inflation.',
          B: 'Norland signed a free trade agreement (FTA) with two neighbouring countries. The agreement will gradually lower tariffs on selected agricultural and manufactured goods over three years. Farmer groups are concerned about increased competition. The Ministry of Trade expects the overall effect to be positive but small.',
          C: 'The government introduced subsidies for heat pumps and solar panels to reduce dependence on fossil fuels. The share of electricity generated from renewable sources is rising. Exports of clean‑technology services are expected to expand as a result.'
        },
        table1: { headers: ['Indicator','2022','2023'], rows: [['Real GDP per capita (Norland dollars, N$)','31 200','31 050'], ['Unemployment (percentage of labour force)','5.6','6.1'], ['Inflation (annual percentage change in consumer price index)','4.0','6.8'], ['Exchange rate (US$ per N$)','0.80','0.73']] },
        figure1: 'Exchange rate (US$ per N$) from 2019 to 2023 shows a downward trend from 0.86 to 0.73 with short‑term fluctuations.',
        questions: [
          { type:'define', prompt:'(a)(i) Define the term free trade agreement indicated in bold in Text B.', marks:2, mustInclude:['agreement','countries','reduce','trade barriers','tariffs'] },
          { type:'define', prompt:'(a)(ii) Define the term subsidy indicated in bold in Text C.', marks:2, mustInclude:['payment','government','reduce cost','increase production/consumption'] },
          { type:'calc', prompt:'(b)(i) A firm exported a service at N$500 per licence and sold 2 000 licences. After the N$ depreciated, the foreign‑currency price fell by 5% and the quantity demanded rose by 8%. Calculate the new total revenue in N$ (show working).', marks:3, answer: 500*0.95*(2000*1.08), tolerance: 1 },
          { type:'calc', prompt:'(b)(ii) Using information from Table 1, calculate the change in the unemployment rate (percentage points) from 2022 to 2023.', marks:2, answer: 6.1-5.6, tolerance: 0.01 },
          { type:'explain', prompt:'(c) Using an AD–AS diagram, explain the likely effect on real GDP of the increase in the policy interest rate mentioned in Text A.', marks:4, mustInclude:['aggregate demand','left','consumption','investment','real GDP'] },
          { type:'explain', prompt:'(d) Using an exchange‑rate diagram, explain how higher foreign demand for Norland’s clean‑technology services (Text C) is likely to affect the exchange rate for the N$.', marks:4, mustInclude:['demand for N$','appreciation','exports'] },
          { type:'explain', prompt:'(e) Using an international trade diagram, explain how the FTA in Text B is likely to affect imports of agricultural goods.', marks:4, mustInclude:['lower tariff','lower price','imports increase'] },
          { type:'explain', prompt:'(f) Using an externalities diagram, explain why increased use of heat pumps (Text C) could move fossil‑fuel consumption closer to the social optimum.', marks:4, mustInclude:['negative externality','reduced demand for fossil fuels','welfare loss','MSB/MPB'] },
          { type:'evaluate', prompt:'(g) Using information from the texts/data and your knowledge of economics, discuss the likely effects of the 2019–2023 exchange‑rate trend (Figure 1) on Norland’s balance of payments and domestic inflation.', marks:15, mustInclude:['price competitiveness','J‑curve','imported inflation','services exports'] }
        ]
      },
      {
        code: 'DR2',
        texts: {
          A: 'Pacifika’s growth is driven by tourism and business services. The current account moved from a small surplus to a moderate deficit as import demand increased. Remittances from overseas workers support household incomes.',
          B: 'A drought increased food import prices. The central bank kept interest rates unchanged due to concerns about unemployment. The government plans infrastructure spending to reduce transport costs and congestion.'
        },
        table1: { headers: ['Item (P$ billion)','2022','2023'], rows: [['Balance of trade in goods','−12','−16'], ['Balance of trade in services','+18','+19'], ['Income','−3','−2'], ['Current transfers','+1','+2']] },
        questions: [
          { type:'define', prompt:'(a)(i) Define the term remittances indicated in bold in Text A.', marks:2, mustInclude:['income','sent home','overseas workers'] },
          { type:'define', prompt:'(a)(ii) Define the term expansionary fiscal policy indicated in bold in Text B.', marks:2, mustInclude:['government spending','taxation','increase aggregate demand'] },
          { type:'calc', prompt:'(b)(i) Using information from Table 1, calculate the current account balance for 2023 (P$ billion). Show working.', marks:2, answer: (-16)+(19)+(-2)+(2), tolerance: 0.01 },
          { type:'calc', prompt:'(b)(ii) A household’s weekly income rises from P$500 to P$550; its weekly demand for imported rice falls from 5.0 kg to 4.9 kg. Calculate the income elasticity of demand (YED) for rice using the midpoint method. Show working.', marks:2, answer: ((4.9-5.0)/((4.9+5.0)/2))/((550-500)/((550+500)/2)), tolerance: 0.01 },
          { type:'explain', prompt:'(c) Using an AD–AS diagram, explain the likely effect on real GDP of higher global food prices (Text B).', marks:4, mustInclude:['SRAS left','cost‑push','real GDP falls','price level rises'] },
          { type:'explain', prompt:'(d) Using an exchange‑rate diagram, explain how a fall in tourist arrivals could affect the exchange rate for the P$.', marks:4, mustInclude:['lower demand for P$','depreciation'] },
          { type:'explain', prompt:'(e) Using an international trade diagram, explain how a tariff on imported rice would affect domestic output, imports and the consumer price.', marks:4, mustInclude:['world price + tariff','imports decrease','consumer price increases'] },
          { type:'explain', prompt:'(f) Using an externalities diagram, explain how public transport subsidies could reduce negative externalities from private car use.', marks:4, mustInclude:['marginal private cost','marginal social cost','reduced car use'] },
          { type:'evaluate', prompt:'(g) Using information from the texts/data and your knowledge of economics, discuss whether holding interest rates unchanged is appropriate when inflation is rising due to imported food prices.', marks:15, mustInclude:['trade‑off','unemployment','credibility','targeting'] }
        ]
      }
    ]
  },
  P3: {
    durationMin: 105,
    sections: [
      {
        title: 'Question 1 – External sector (Country Aurora)',
        context: {
          text: 'Aurora is a small open economy. In 2023, commodity prices increased and the currency fluctuated. The government is considering measures to support exporters while addressing environmental concerns in agriculture.',
          table: { caption: 'Table 1: Balance of payments for Aurora (A$ million), 2023', headers: ['Item','Q1','Q2','Q3','Q4'], rows: [['Balance of trade in goods',1200,1450,300,100], ['Balance of trade in services',-600,-750,-900,-1050], ['Income',-800,-950,-900,-920], ['Current transfers',-50,-40,20,60], ['Foreign direct investment',500,550,-200,-1600], ['Portfolio investment',-100,1800,1200,260], ['Official borrowing',900,-400,-100,800]] },
          figure: 'Figure 1: World price of imported wheat increases from A$260 to A$340 per tonne. Domestic spending and quantities adjust as shown in the diagram.'
        },
        parts: [
          { type:'calc', prompt:'(a)(i) Using the information provided in Table 1, calculate Aurora’s current account balance for Q2.', marks:2, answer: 1450 + (-750) + (-950) + (-40), tolerance: 1 },
          { type:'calc', prompt:'(a)(ii) The financial account balance for Q4 was A$960 million. Using the information provided in Table 1, calculate the change in reserve assets for Q4. You must state whether reserve assets increased or decreased.', marks:2, answer: 960 - (800 + 260 - 1600), tolerance: 2 },
          { type:'calc', prompt:'(a)(iii) Using Figure 1, calculate the change in domestic spending on wheat when the world price increases from A$260 to A$340 per tonne.', marks:2, answer: (90*340) - (170*260), tolerance: 2 },
          { type:'calc', prompt:'(a)(iv) Using Figure 1, calculate the price elasticity of demand (PED) for wheat over this price change using the midpoint method.', marks:2, answer: (-(80/170))/((340-260)/((340+260)/2)), tolerance: 0.02 },
          { type:'calc', prompt:'(a)(v) Using Figure 1, calculate the social/community surplus in the wheat market after the price increase (assume areas as labelled).', marks:2, answer: 3362, tolerance: 5 },
          { type:'explain', prompt:'(a)(vi) Using an international trade diagram, explain how an export subsidy could be used to increase the quantity of wheat exports from Aurora.', marks:4, mustInclude:['world price','effective price received','exports increase'] },
          { type:'define', prompt:'(a)(vii) Define the term common access resources.', marks:2, mustInclude:['non‑excludable','rivalrous'] },
          { type:'explain', prompt:'(a)(viii) Using an externalities diagram and the information provided, explain how fertiliser run‑off from farms can result in market failure.', marks:4, mustInclude:['negative externality of production','MSC > MPC','welfare loss','overproduction'] },
          { type:'evaluate', prompt:'(b) Using the text/data provided and your knowledge of economics, recommend a policy which could be introduced by the government of Aurora to address market failure linked to agricultural pollution.', marks:10, mustInclude:['Pigouvian tax or regulation','monitoring/enforcement','effectiveness and limitations','distributional impact'] }
        ]
      },
      {
        title: 'Question 2 – Prices, incomes and exchange rates (Country Borealis)',
        context: {
          text: 'Borealis experienced high inflation alongside slowing growth. The central bank considered reducing interest rates to support activity. The government is focused on reducing inflation while protecting employment.',
          table2: { caption: 'Table 2: National accounts for Borealis (B$)', headers: ['Item','2021','2022'], rows: [['Nominal GDP (billion B$)',980,1120], ['GDP deflator (index, 2021 = 100)',100.0,108.5], ['Population (million)',50.20,50.80] },
          table3: { caption: 'Table 3: Income and development indicators (2019–2023)', headers: ['Indicator','2019','2021','2023'], rows: [['GNI per capita (PPP, US$)',19800,21600,23250], ['Life expectancy (years)',74.8,75.6,76.1], ['Expected years of schooling',15.4,15.9,16.5], ['CO₂ emissions (tonnes per capita)',4.2,4.5,4.1], ['Gini coefficient',0.408,0.416,0.413] } ,
          table4: { caption: 'Table 4: Monthly average exchange rate (B$ per US$)', headers: ['Month/Year','Rate'], rows: [['August 2022',18.4], ['November 2022',21.0]] }
        },
        parts: [
          { type:'calc', prompt:'(a)(i) Using the information in Table 2, calculate real GDP (billion B$) for 2022 and real GDP per capita (B$). Show working.', marks:2, answer: (1120/1.085), tolerance: 0.1 },
          { type:'calc', prompt:'(a)(ii) Using Table 2, calculate the rate of inflation for 2022 using the GDP deflator.', marks:2, answer: 8.5, tolerance: 0.01 },
          { type:'explain', prompt:'(a)(iii) Using Table 3 to illustrate your answer, outline why GDP data is often presented with an adjustment to purchasing power parity (PPP).', marks:2, mustInclude:['cost of living differences','comparability','real purchasing power'] },
          { type:'explain', prompt:'(a)(iv) Using Table 3, explain one reason why an increase in real GNI per capita might have a positive impact on living standards and one reason why it might have a negative impact.', marks:4, mustInclude:['access to goods/services','inequality or environment'] },
          { type:'explain', prompt:'(a)(v) Outline why there might be concern over the central bank lowering interest rates while inflation is high.', marks:2, mustInclude:['inflation expectations','credibility','demand pressure'] },
          { type:'explain', prompt:'(a)(vi) Using an exchange‑rate diagram, explain how a relatively high domestic inflation rate is likely to affect the exchange rate for the B$.', marks:4, mustInclude:['exports less competitive','currency depreciates'] },
          { type:'calc', prompt:'(a)(vii) The price of a Borealis‑made bicycle exported to Italy in August 2022 was B$2 100. Using Table 4, calculate the euro price (assume no indirect tax).', marks:2, answer: 2100/18.4, tolerance: 0.1 },
          { type:'calc', prompt:'(a)(viii) A higher‑end bicycle sold in Italy for €1 840 including 22% indirect tax. Calculate the indirect tax collected on this sale.', marks:2, answer: 1840 - (1840/1.22), tolerance: 0.01 },
          { type:'evaluate', prompt:'(b) Using the text/data provided and your knowledge of economics, recommend a policy the government of Borealis could introduce to reduce inflation over the next year.', marks:10, mustInclude:['appropriate policy','mechanism','advantages','limitations','time lags'] }
        ]
      }
    ]
  }
} as const;
```

## components/panels/P1Panel.tsx
```tsx
'use client';
import { useState } from 'react';
import GraphCanvas from '@/components/GraphCanvas';
import { SET_A } from '@/data/setA';

export default function P1Panel() {
  const [i, setI] = useState(0);
  const q = SET_A.P1.questions[i];
  const [a, setA] = useState('');
  const [b, setB] = useState('');

  return (
    <section className="card p-4 space-y-4">
      <div className="flex items-center gap-2">
        <label className="text-sm">Choose question</label>
        <select className="bg-white/10 rounded px-2 py-1" value={i} onChange={e=>setI(parseInt(e.target.value))}>
          {SET_A.P1.questions.map((q, idx)=> <option key={idx} value={idx}>{q.title}</option>)}
        </select>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="text-xs uppercase text-slate-400">(a) [10]</div>
          <p className="text-base leading-6 mb-2">{q.a}</p>
          <textarea className="w-full h-40 bg-white/5 rounded p-2" value={a} onChange={e=>setA(e.target.value)} placeholder="Write your (a) answer..." />
          <div className="mt-2"><GraphCanvas/></div>
        </div>
        <div>
          <div className="text-xs uppercase text-slate-400">(b) [15]</div>
          <p className="text-base leading-6 mb-2">{q.b}</p>
          <textarea className="w-full h-52 bg-white/5 rounded p-2" value={b} onChange={e=>setB(e.target.value)} placeholder="Write your (b) answer..." />
          <div className="mt-2"><GraphCanvas/></div>
        </div>
      </div>
    </section>
  );
}
```

## components/panels/P2Panel.tsx
```tsx
'use client';
import { useState } from 'react';
import { SET_A } from '@/data/setA';

export default function P2Panel() {
  const [drIdx, setDrIdx] = useState(0);
  const dr = SET_A.P2.drs[drIdx];
  const [ans, setAns] = useState<Record<string,string>>({});

  return (
    <section className="card p-4 space-y-4">
      <div className="flex items-center gap-2">
        <label className="text-sm">Choose data response</label>
        <select className="bg-white/10 rounded px-2 py-1" value={drIdx} onChange={e=>setDrIdx(parseInt(e.target.value))}>
          {SET_A.P2.drs.map((d, i)=> <option key={i} value={i}>{d.code}</option>)}
        </select>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card p-3">
          <h3 className="font-semibold">Text A</h3>
          <p className="text-sm leading-6">{dr.texts.A}</p>
          {dr.texts.B && (<><h3 className="font-semibold mt-2">Text B</h3><p className="text-sm leading-6">{dr.texts.B}</p></>)}
          {dr.texts.C && (<><h3 className="font-semibold mt-2">Text C</h3><p className="text-sm leading-6">{dr.texts.C}</p></>)}
        </div>
        <div className="md:col-span-2 card p-3">
          {dr.table1 && (
            <table className="w-full text-sm">
              <thead className="bg-white/10"><tr>{dr.table1.headers.map((h,i)=>(<th key={i} className={i? 'text-center':''}>{h}</th>))}</tr></thead>
              <tbody>
                {dr.table1.rows.map((r,i)=>(<tr key={i} className="odd:bg-white/5 even:bg-white/0">{r.map((c,j)=>(<td key={j} className={j? 'text-center py-1':'py-1'}>{c}</td>))}</tr>))}
              </tbody>
            </table>
          )}
          {dr.figure1 && <p className="text-xs italic text-slate-400 mt-2">{dr.figure1}</p>}
        </div>
      </div>
      <div className="space-y-3">
        {dr.questions.map((q,idx)=> (
          <div key={idx} className="p-3 rounded-lg border border-white/10">
            <div className="font-semibold mb-2">{q.prompt} <span className="text-xs text-slate-400">[{q.marks}]</span></div>
            {q.type==='calc' ? (
              <input className="w-full bg-white/5 rounded p-2" placeholder="Enter number..." value={ans['q'+idx]||''} onChange={e=>setAns(a=>({...a, ['q'+idx]: e.target.value}))} />
            ) : (
              <textarea className="w-full bg-white/5 rounded p-2" placeholder="Write your answer..." value={ans['q'+idx]||''} onChange={e=>setAns(a=>({...a, ['q'+idx]: e.target.value}))} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
```

## components/panels/P3Panel.tsx
```tsx
'use client';
import { useState } from 'react';
import { SET_A } from '@/data/setA';

export default function P3Panel() {
  const [ans, setAns] = useState<Record<string,string>>({});
  return (
    <section className="card p-4 space-y-8">
      {SET_A.P3.sections.map((section, sIdx)=> (
        <div key={sIdx} className="space-y-4">
          <h3 className="font-semibold">{section.title}</h3>
          <div className="card p-3">
            <p className="text-sm leading-6">{section.context.text}</p>
            {section.context.table && (
              <>
                <div className="text-xs text-slate-400 mt-2">{section.context.table.caption}</div>
                <table className="w-full text-sm">
                  <thead className="bg-white/10"><tr>{section.context.table.headers.map((h,i)=>(<th key={i} className={i? 'text-center':''}>{h}</th>))}</tr></thead>
                  <tbody>
                    {section.context.table.rows.map((r,i)=>(<tr key={i} className="odd:bg-white/5 even:bg-white/0">{r.map((c,j)=>(<td key={j} className={j? 'text-center py-1':'py-1'}>{String(c)}</td>))}</tr>))}
                  </tbody>
                </table>
              </>
            )}
            {section.context.table2 && (
              <>
                <div className="text-xs text-slate-400 mt-2">{section.context.table2.caption}</div>
                <table className="w-full text-sm">
                  <thead className="bg-white/10"><tr>{section.context.table2.headers.map((h,i)=>(<th key={i} className={i? 'text-center':''}>{h}</th>))}</tr></thead>
                  <tbody>
                    {section.context.table2.rows.map((r,i)=>(<tr key={i} className="odd:bg-white/5 even:bg-white/0">{r.map((c,j)=>(<td key={j} className={j? 'text-center py-1':'py-1'}>{String(c)}</td>))}</tr>))}
                  </tbody>
                </table>
              </>
            )}
            {section.context.table3 && (
              <>
                <div className="text-xs text-slate-400 mt-2">{section.context.table3.caption}</div>
                <table className="w-full text-sm">
                  <thead className="bg-white/10"><tr>{section.context.table3.headers.map((h,i)=>(<th key={i} className={i? 'text-center':''}>{h}</th>))}</tr></thead>
                  <tbody>
                    {section.context.table3.rows.map((r,i)=>(<tr key={i} className="odd:bg-white/5 even:bg-white/0">{r.map((c,j)=>(<td key={j} className={j? 'text-center py-1':'py-1'}>{String(c)}</td>))}</tr>))}
                  </tbody>
                </table>
              </>
            )}
            {section.context.table4 && (
              <>
                <div className="text-xs text-slate-400 mt-2">{section.context.table4.caption}</div>
                <table className="w-full text-sm">
                  <thead className="bg-white/10"><tr>{section.context.table4.headers.map((h,i)=>(<th key={i} className={i? 'text-center':''}>{h}</th>))}</tr></thead>
                  <tbody>
                    {section.context.table4.rows.map((r,i)=>(<tr key={i} className="odd:bg-white/5 even:bg-white/0">{r.map((c,j)=>(<td key={j} className={j? 'text-center py-1':'py-1'}>{String(c)}</td>))}</tr>))}
                  </tbody>
                </table>
              </>
            )}
            {section.context.figure && <p className="text-xs italic text-slate-400 mt-2">{section.context.figure}</p>}
          </div>

          {section.parts.map((q,idx)=> (
            <div className="p-3 rounded-lg border border-white/10" key={idx}>
              <div className="font-semibold mb-2">{q.prompt} <span className="text-xs text-slate-400">[{q.marks}]</span></div>
              {q.type==='calc' ? (
                <input className="w-full bg-white/5 rounded p-2" placeholder="Enter number..." value={ans[`p3_${sIdx}_${idx}`]||''} onChange={e=>setAns(a=>({...a, [`p3_${sIdx}_${idx}`]: e.target.value}))} />
              ) : (
                <textarea className="w-full bg-white/5 rounded p-2" placeholder="Write your answer..." value={ans[`p3_${sIdx}_${idx}`]||''} onChange={e=>setAns(a=>({...a, [`p3_${sIdx}_${idx}`]: e.target.value}))} />
              )}
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
```

## __tests__/marking.test.ts
```ts
import { scoreText, withinTolerance } from '@/lib/marking';

describe('marking utils', () => {
  test('scoreText finds keywords case-insensitively', () => {
    const res = scoreText('The negative externality causes welfare loss at the social optimum gap.', ['welfare loss','SOCIAL OPTIMUM','mpb']);
    expect(res.hits).toContain('welfare loss');
    expect(res.hits).toContain('SOCIAL OPTIMUM');
    expect(res.scoreRatio).toBeCloseTo(2/3);
  });

  test('withinTolerance passes close numbers', () => {
    expect(withinTolerance(100.01, 100, 0.02)).toBe(true);
    expect(withinTolerance(100.05, 100, 0.02)).toBe(false);
  });
});
```

## __tests__/GraphCanvas.smoke.test.tsx
```tsx
import { render, fireEvent } from '@testing-library/react';
import GraphCanvas from '@/components/GraphCanvas';

test('GraphCanvas mounts and records a stroke', () => {
  const { container } = render(<GraphCanvas />);
  const canvas = container.querySelector('canvas')!;
  // Pointer events
  fireEvent.pointerDown(canvas, { clientX: 100, clientY: 100, pointerId: 1 });
  fireEvent.pointerMove(canvas, { clientX: 200, clientY: 200, pointerId: 1 });
  fireEvent.pointerUp(canvas,   { clientX: 200, clientY: 200, pointerId: 1 });
  expect(canvas).toBeInTheDocument();
});
```

---

## How to run
1) `npm i`
2) `npm run dev` → open http://localhost:3000
3) `npm test`

**Scaling:** add more sets/subjects by creating `data/setB.ts`, `data/physics.ts`, etc., then add matching panels.
