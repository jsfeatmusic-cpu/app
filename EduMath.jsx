import React, { useState, useMemo } from 'react';
import { Calculator, Shapes, BarChart2, TrendingUp, Home, ArrowRight, BookOpen } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  // Navegación principal
  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomeView setView={setCurrentView} />;
      case 'algebra': return <AlgebraView />;
      case 'geometria': return <GeometriaView />;
      case 'estadistica': return <EstadisticaView />;
      case 'analisis': return <AnalisisView />;
      default: return <HomeView setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Barra de navegación superior */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setCurrentView('home')}>
              <div className="bg-indigo-600 p-2 rounded-lg mr-3">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-900 tracking-tight">EduMath</span>
            </div>
            <div className="hidden sm:flex items-center space-x-1">
              <NavButton view="algebra" current={currentView} setView={setCurrentView} icon={<Calculator size={18} />} label="Álgebra" />
              <NavButton view="geometria" current={currentView} setView={setCurrentView} icon={<Shapes size={18} />} label="Geometría" />
              <NavButton view="estadistica" current={currentView} setView={setCurrentView} icon={<BarChart2 size={18} />} label="Estadística" />
              <NavButton view="analisis" current={currentView} setView={setCurrentView} icon={<TrendingUp size={18} />} label="Análisis" />
            </div>
            {/* Menú móvil simplificado */}
            <div className="flex sm:hidden items-center">
              <select 
                className="bg-slate-100 border-none rounded-md py-2 px-4 text-sm font-medium"
                value={currentView}
                onChange={(e) => setCurrentView(e.target.value)}
              >
                <option value="home">Inicio</option>
                <option value="algebra">Álgebra</option>
                <option value="geometria">Geometría</option>
                <option value="estadistica">Estadística</option>
                <option value="analisis">Análisis</option>
              </select>
            </div>
          </div>
        </div>
      </nav>

      {/* Área de contenido principal */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>
      
      {/* Pie de página */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center mt-12">
        <p>© 2026 EduMath. Aplicación educativa optimizada para GitHub Pages.</p>
      </footer>
    </div>
  );
}

// --- Componentes Compartidos ---

function NavButton({ view, current, setView, icon, label }) {
  const isActive = current === view;
  return (
    <button
      onClick={() => setView(view)}
      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function SectionHeader({ title, description, icon: Icon, colorClass }) {
  return (
    <div className="mb-8 flex items-center space-x-4">
      <div className={`p-4 rounded-2xl ${colorClass}`}>
        <Icon className="h-8 w-8 text-white" />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
        <p className="text-slate-500 mt-1">{description}</p>
      </div>
    </div>
  );
}

// --- Vista de Inicio ---

function HomeView({ setView }) {
  const modules = [
    { id: 'algebra', title: 'Álgebra', desc: 'Ecuaciones cuadráticas y resolución paso a paso.', icon: Calculator, color: 'bg-indigo-500', hover: 'hover:border-indigo-500' },
    { id: 'geometria', title: 'Geometría', desc: 'Cálculo interactivo de áreas y perímetros.', icon: Shapes, color: 'bg-emerald-500', hover: 'hover:border-emerald-500' },
    { id: 'estadistica', title: 'Estadística', desc: 'Análisis de datos: media, mediana y moda.', icon: BarChart2, color: 'bg-amber-500', hover: 'hover:border-amber-500' },
    { id: 'analisis', title: 'Análisis Mat.', desc: 'Introducción a las derivadas y reglas básicas.', icon: TrendingUp, color: 'bg-purple-500', hover: 'hover:border-purple-500' },
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center max-w-2xl mx-auto pt-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Aprende Matemáticas de Forma <span className="text-indigo-600">Interactiva</span>
        </h1>
        <p className="text-lg text-slate-600 mb-8">
          Explora conceptos fundamentales a través de herramientas visuales y calculadoras paso a paso. Diseñado para estudiantes y curiosos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {modules.map((m) => (
          <div 
            key={m.id}
            onClick={() => setView(m.id)}
            className={`group bg-white p-6 rounded-2xl shadow-sm border border-slate-200 cursor-pointer transition-all hover:shadow-md ${m.hover}`}
          >
            <div className="flex items-start space-x-4">
              <div className={`p-3 rounded-xl ${m.color}`}>
                <m.icon className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{m.title}</h3>
                <p className="text-slate-500 mb-4">{m.desc}</p>
                <div className="flex items-center text-sm font-semibold text-indigo-600">
                  <span>Comenzar módulo</span>
                  <ArrowRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Vista de Álgebra ---

function AlgebraView() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-5);
  const [c, setC] = useState(6);

  const calculateRoots = () => {
    const discriminant = (b * b) - (4 * a * c);
    let steps = [];
    let roots = [];

    steps.push(`Ecuación: ${a}x² ${b >= 0 ? '+' : ''}${b}x ${c >= 0 ? '+' : ''}${c} = 0`);
    steps.push(`Fórmula General: x = (-b ± √(b² - 4ac)) / 2a`);
    steps.push(`1. Identificamos coeficientes: a=${a}, b=${b}, c=${c}`);
    steps.push(`2. Calculamos el discriminante (Δ = b² - 4ac):`);
    steps.push(`   Δ = (${b})² - 4(${a})(${c})`);
    steps.push(`   Δ = ${b * b} - ${4 * a * c} = ${discriminant}`);

    if (a === 0) {
      return { steps: ["El coeficiente 'a' no puede ser 0 en una ecuación cuadrática."], roots: null, type: 'error' };
    }

    if (discriminant > 0) {
      const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
      const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
      steps.push(`3. Como Δ > 0, existen dos raíces reales y distintas.`);
      steps.push(`   x₁ = (-(${b}) + √${discriminant}) / ${2 * a} = ${x1.toFixed(2)}`);
      steps.push(`   x₂ = (-(${b}) - √${discriminant}) / ${2 * a} = ${x2.toFixed(2)}`);
      roots = [x1, x2];
      return { steps, roots, type: 'real' };
    } else if (discriminant === 0) {
      const x = -b / (2 * a);
      steps.push(`3. Como Δ = 0, existe una raíz real doble.`);
      steps.push(`   x = -(${b}) / ${2 * a} = ${x.toFixed(2)}`);
      roots = [x];
      return { steps, roots, type: 'doble' };
    } else {
      steps.push(`3. Como Δ < 0, las raíces son números complejos (no reales).`);
      const realPart = (-b / (2 * a)).toFixed(2);
      const imagPart = (Math.sqrt(Math.abs(discriminant)) / (2 * a)).toFixed(2);
      steps.push(`   x₁ = ${realPart} + ${imagPart}i`);
      steps.push(`   x₂ = ${realPart} - ${imagPart}i`);
      roots = [`${realPart} + ${imagPart}i`, `${realPart} - ${imagPart}i`];
      return { steps, roots, type: 'compleja' };
    }
  };

  const result = calculateRoots();

  return (
    <div className="animate-in fade-in duration-500">
      <SectionHeader title="Álgebra" description="Resolución de Ecuaciones Cuadráticas (ax² + bx + c = 0)" icon={Calculator} colorClass="bg-indigo-500" />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-1">
          <h3 className="font-bold text-lg mb-4 text-slate-800">Parámetros</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Valor de a</label>
              <input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Valor de b</label>
              <input type="number" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Valor de c</label>
              <input type="number" value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-indigo-50 rounded-xl text-center border border-indigo-100">
            <p className="text-sm text-indigo-600 font-semibold mb-1">Ecuación actual:</p>
            <p className="text-xl font-mono text-indigo-900">
              {a}x² {b >= 0 ? '+' : ''}{b}x {c >= 0 ? '+' : ''}{c} = 0
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-2">
          <h3 className="font-bold text-lg mb-4 text-slate-800">Solución Paso a Paso</h3>
          
          <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-700 whitespace-pre-wrap border border-slate-200 space-y-2">
            {result.steps.map((step, idx) => (
              <div key={idx}>{step}</div>
            ))}
          </div>

          {result.type !== 'error' && (
            <div className="mt-6">
              <h4 className="font-semibold text-slate-800 mb-3">Resultado Final:</h4>
              <div className="flex flex-wrap gap-4">
                {result.roots.map((r, idx) => (
                  <div key={idx} className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-mono text-lg shadow-sm">
                    x{result.roots.length > 1 ? idx + 1 : ''} = {typeof r === 'number' ? r.toFixed(4).replace(/\.0000$/, '') : r}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- Vista de Geometría ---

function GeometriaView() {
  const [shape, setShape] = useState('rectangulo');
  const [w, setW] = useState(5);
  const [h, setH] = useState(10);
  const [r, setR] = useState(5);

  const renderInputs = () => {
    if (shape === 'rectangulo') {
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Base (b)</label>
            <input type="number" min="0" value={w} onChange={(e) => setW(Math.max(0, Number(e.target.value)))} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Altura (h)</label>
            <input type="number" min="0" value={h} onChange={(e) => setH(Math.max(0, Number(e.target.value)))} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
        </>
      );
    } else if (shape === 'circulo') {
      return (
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Radio (r)</label>
          <input type="number" min="0" value={r} onChange={(e) => setR(Math.max(0, Number(e.target.value)))} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-emerald-500 outline-none" />
        </div>
      );
    } else if (shape === 'triangulo') {
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Base (b)</label>
            <input type="number" min="0" value={w} onChange={(e) => setW(Math.max(0, Number(e.target.value)))} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Altura (h)</label>
            <input type="number" min="0" value={h} onChange={(e) => setH(Math.max(0, Number(e.target.value)))} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <p className="text-xs text-slate-500 col-span-2 mt-2">* Perímetro asume un triángulo isósceles para simplificar.</p>
        </>
      );
    }
  };

  const getResults = () => {
    let area = 0, perim = 0, formulaA = '', formulaP = '';
    if (shape === 'rectangulo') {
      area = w * h;
      perim = 2 * (w + h);
      formulaA = `Área = b × h = ${w} × ${h} = ${area}`;
      formulaP = `Perímetro = 2(b + h) = 2(${w} + ${h}) = ${perim}`;
    } else if (shape === 'circulo') {
      area = Math.PI * r * r;
      perim = 2 * Math.PI * r;
      formulaA = `Área = π × r² = π × ${r}² ≈ ${area.toFixed(2)}`;
      formulaP = `Perímetro = 2 × π × r = 2 × π × ${r} ≈ ${perim.toFixed(2)}`;
    } else if (shape === 'triangulo') {
      area = (w * h) / 2;
      const lado = Math.sqrt(Math.pow(w/2, 2) + Math.pow(h, 2));
      perim = w + (2 * lado);
      formulaA = `Área = (b × h) / 2 = (${w} × ${h}) / 2 = ${area}`;
      formulaP = `Perímetro ≈ b + 2l ≈ ${w} + 2(${lado.toFixed(2)}) ≈ ${perim.toFixed(2)}`;
    }
    return { area, perim, formulaA, formulaP };
  };

  const res = getResults();

  return (
    <div className="animate-in fade-in duration-500">
      <SectionHeader title="Geometría" description="Calculadora visual de áreas y perímetros" icon={Shapes} colorClass="bg-emerald-500" />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg mb-4 text-slate-800">Seleccionar Figura</h3>
          <div className="flex flex-col space-y-2 mb-6">
            {['rectangulo', 'circulo', 'triangulo'].map(s => (
              <label key={s} className={`flex items-center p-3 rounded-lg cursor-pointer border ${shape === s ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:bg-slate-50'}`}>
                <input type="radio" name="shape" checked={shape === s} onChange={() => setShape(s)} className="mr-3 text-emerald-600 focus:ring-emerald-500" />
                <span className="capitalize font-medium text-slate-700">{s}</span>
              </label>
            ))}
          </div>

          <h3 className="font-bold text-lg mb-4 text-slate-800 border-t pt-4">Dimensiones</h3>
          <div className="grid grid-cols-2 gap-4">
            {renderInputs()}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-2 flex flex-col items-center justify-center">
          {/* Visualización Simple con CSS/SVG */}
          <div className="h-48 w-full flex items-center justify-center mb-8 border-b border-slate-100 pb-8">
            {shape === 'rectangulo' && (
              <div 
                className="bg-emerald-200 border-4 border-emerald-600 transition-all" 
                style={{ width: `${Math.min(200, Math.max(50, w*10))}px`, height: `${Math.min(150, Math.max(50, h*10))}px` }}
              ></div>
            )}
            {shape === 'circulo' && (
              <div 
                className="bg-emerald-200 border-4 border-emerald-600 rounded-full transition-all" 
                style={{ width: `${Math.min(200, Math.max(50, r*20))}px`, height: `${Math.min(200, Math.max(50, r*20))}px` }}
              ></div>
            )}
            {shape === 'triangulo' && (
              <div 
                className="w-0 h-0 border-solid transition-all" 
                style={{ 
                  borderLeftWidth: `${Math.min(100, Math.max(25, w*5))}px`, borderRightWidth: `${Math.min(100, Math.max(25, w*5))}px`, 
                  borderBottomWidth: `${Math.min(150, Math.max(50, h*10))}px`, 
                  borderColor: 'transparent transparent #059669 transparent' 
                }}
              ></div>
            )}
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
              <p className="text-emerald-800 font-bold mb-1">Área</p>
              <p className="text-2xl font-mono text-emerald-600">{typeof res.area === 'number' && res.area % 1 !== 0 ? res.area.toFixed(2) : res.area}</p>
              <p className="text-sm font-mono text-slate-500 mt-2">{res.formulaA}</p>
            </div>
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
              <p className="text-emerald-800 font-bold mb-1">Perímetro</p>
              <p className="text-2xl font-mono text-emerald-600">{typeof res.perim === 'number' && res.perim % 1 !== 0 ? res.perim.toFixed(2) : res.perim}</p>
              <p className="text-sm font-mono text-slate-500 mt-2">{res.formulaP}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Vista de Estadística ---

function EstadisticaView() {
  const [inputData, setInputData] = useState("12, 15, 12, 18, 20, 22, 15, 12");

  const stats = useMemo(() => {
    // Parsear y limpiar datos
    const rawArr = inputData.split(/[,;\s]+/).map(n => n.trim()).filter(n => n !== "");
    const numbers = rawArr.map(Number).filter(n => !isNaN(n));
    
    if (numbers.length === 0) return null;

    numbers.sort((a, b) => a - b);
    
    // Media
    const sum = numbers.reduce((acc, curr) => acc + curr, 0);
    const mean = sum / numbers.length;

    // Mediana
    const mid = Math.floor(numbers.length / 2);
    const median = numbers.length % 2 !== 0 ? numbers[mid] : ((numbers[mid - 1] + numbers[mid]) / 2);

    // Moda
    const frequency = {};
    let maxFreq = 0;
    numbers.forEach(num => {
      frequency[num] = (frequency[num] || 0) + 1;
      if (frequency[num] > maxFreq) maxFreq = frequency[num];
    });
    const modes = Object.keys(frequency).filter(k => frequency[k] === maxFreq).map(Number);
    const modeText = modes.length === numbers.length ? "No hay moda" : modes.join(", ");

    return {
      count: numbers.length,
      sorted: numbers.join(", "),
      mean: mean.toFixed(2),
      median: median.toFixed(2),
      mode: modeText,
      sum,
      max: numbers[numbers.length - 1],
      min: numbers[0]
    };
  }, [inputData]);

  return (
    <div className="animate-in fade-in duration-500">
      <SectionHeader title="Estadística" description="Análisis de medidas de tendencia central" icon={BarChart2} colorClass="bg-amber-500" />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-1">
          <h3 className="font-bold text-lg mb-4 text-slate-800">Conjunto de Datos</h3>
          <p className="text-sm text-slate-500 mb-2">Ingresa números separados por comas o espacios.</p>
          <textarea 
            value={inputData}
            onChange={(e) => setInputData(e.target.value)}
            className="w-full h-40 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none resize-none font-mono text-sm"
            placeholder="Ejemplo: 10, 20, 30..."
          ></textarea>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-2">
          {stats ? (
            <div>
              <h3 className="font-bold text-lg mb-4 text-slate-800 border-b pb-2">Resultados del Análisis</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <StatCard title="Media (Promedio)" value={stats.mean} formula={`Suma / N = ${stats.sum} / ${stats.count}`} color="amber" />
                <StatCard title="Mediana" value={stats.median} formula="Valor central" color="amber" />
                <StatCard title="Moda" value={stats.mode} formula="Valor más frecuente" color="amber" />
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm">
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <div className="text-slate-500">Cantidad de datos (N):</div>
                  <div className="font-semibold text-slate-800">{stats.count}</div>
                  
                  <div className="text-slate-500">Valor Mínimo:</div>
                  <div className="font-semibold text-slate-800">{stats.min}</div>
                  
                  <div className="text-slate-500">Valor Máximo:</div>
                  <div className="font-semibold text-slate-800">{stats.max}</div>
                  
                  <div className="text-slate-500 mt-2 border-t pt-2">Datos ordenados:</div>
                  <div className="font-mono text-xs text-slate-600 mt-2 border-t pt-2 break-all">{stats.sorted}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-400">
              Ingresa al menos un número válido para ver los resultados.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, formula, color }) {
  return (
    <div className={`bg-${color}-50 p-4 rounded-xl border border-${color}-100 flex flex-col items-center text-center`}>
      <span className={`text-${color}-800 font-medium text-sm mb-1`}>{title}</span>
      <span className={`text-3xl font-bold text-${color}-600 my-2`}>{value}</span>
      <span className="text-xs text-slate-500">{formula}</span>
    </div>
  );
}

// --- Vista de Análisis Matemático ---

function AnalisisView() {
  const [coef, setCoef] = useState(3);
  const [exp, setExp] = useState(4);

  const derivadaCoef = coef * exp;
  const derivadaExp = exp - 1;

  return (
    <div className="animate-in fade-in duration-500">
      <SectionHeader title="Análisis Matemático" description="Introducción a la Derivada: Regla de la Potencia" icon={TrendingUp} colorClass="bg-purple-500" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-xl mb-2 text-slate-800">La Regla de la Potencia</h3>
          <p className="text-slate-600 mb-6">
            Para derivar una función de la forma <strong className="font-mono text-purple-700">f(x) = a·xⁿ</strong>, multiplicamos el coeficiente "a" por el exponente "n", y luego restamos 1 al exponente original.
          </p>
          
          <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 text-center mb-8">
            <p className="text-lg font-mono text-slate-700 mb-2">Si f(x) = a·x<sup className="text-sm">n</sup></p>
            <p className="text-2xl font-mono text-purple-700 font-bold">f'(x) = (a·n)·x<sup className="text-sm">n-1</sup></p>
          </div>

          <h4 className="font-semibold text-slate-800 mb-3">Prueba tú mismo:</h4>
          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-600 mb-1">Coeficiente (a)</label>
              <input type="number" value={coef} onChange={(e) => setCoef(Number(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-purple-500 outline-none" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-600 mb-1">Exponente (n)</label>
              <input type="number" value={exp} onChange={(e) => setExp(Number(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-purple-500 outline-none" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-center">
          <h3 className="font-bold text-lg mb-6 text-slate-800 text-center border-b pb-4">Resultado de la Derivada</h3>
          
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-sm text-slate-500 mb-1">Función Original</p>
              <p className="text-3xl font-mono text-slate-800">
                f(x) = {coef}x<sup className="text-xl">{exp}</sup>
              </p>
            </div>

            <div className="flex justify-center">
              <TrendingUp className="text-purple-300 h-8 w-8" />
            </div>

            <div className="text-center bg-purple-50 py-6 rounded-xl border border-purple-200 shadow-inner">
              <p className="text-sm text-purple-600 font-semibold mb-2">Función Derivada</p>
              <p className="text-4xl font-mono text-purple-700 font-bold">
                f'(x) = {derivadaCoef}x<sup className="text-2xl">{derivadaExp === 1 ? '' : derivadaExp}</sup>
                {derivadaExp === 0 && <span className="text-2xl ml-2 text-purple-400">(la 'x' desaparece)</span>}
              </p>
              <p className="text-xs text-purple-500 mt-4 font-mono">
                Pasos: ({coef} × {exp})x^({exp} - 1)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
