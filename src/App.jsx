import { useState, useMemo, useCallback } from 'react';
import { Calculator, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import MatrixConfig from './components/MatrixConfig';
import PatternTranslator from './components/PatternTranslator';
import ConversionEngine from './components/ConversionEngine';
import OperationsLab from './components/OperationsLab';

export default function App() {
  // NUEVO ESTADO: Un Array Dinámico en lugar de un objeto fijo. 
  // Cada caja tiene un ID único para que React no se confunda al invertir el array.
  const [matrix, setMatrix] = useState([
    { id: 1, letter: 'A', value: 3 },
    { id: 2, letter: 'B', value: 2 },
    { id: 3, letter: 'C', value: 0 },
    { id: 4, letter: 'D', value: 1 },
    { id: 5, letter: 'E', value: 5 },
    { id: 6, letter: 'F', value: 3 },
    { id: 7, letter: 'G', value: 4 },
    { id: 8, letter: 'H', value: 5 }
  ]);
  
  const [pattern, setPattern] = useState('');
  const [manualDecimal, setManualDecimal] = useState('2403.35');
  const [isLabOpen, setIsLabOpen] = useState(false);

  // NUEVA LÓGICA DE TRADUCCIÓN: Protege el motor matemático adaptando el nuevo array.
  const translatePattern = useCallback((pat, matArray) => {
    if (!pat) return '';
    
    // Creamos un diccionario temporal ultra-rápido { A: 3, B: 2 ... }
    const lookup = {};
    matArray.forEach(item => {
      if(item.letter) lookup[item.letter.toUpperCase()] = item.value;
    });

    return pat.split('').map(char => {
      const upperChar = char.toUpperCase();
      if (lookup[upperChar] !== undefined) return lookup[upperChar];
      if (char === '.' || char === ',') return '.';
      return char; 
    }).join('');
  }, []);

  const activeDecimalValue = useMemo(() => {
    if (pattern) {
      return translatePattern(pattern, matrix);
    }
    return manualDecimal;
  }, [pattern, matrix, manualDecimal, translatePattern]);

  const handlePatternChange = (newPattern) => {
    setPattern(newPattern);
  };

  const handleManualDecimalChange = (newDecimal) => {
    setManualDecimal(newDecimal);
    setPattern(''); 
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8 font-sans relative">
      <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
        
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 md:px-8 md:py-5 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
              Oniros<span className="text-blue-600">.</span>
            </h1>
          </div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
            <button 
              onClick={() => setIsLabOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-lg"
            >
              <Calculator className="w-4 h-4" /> Laboratorio de Operaciones
            </button>
          </div>
        </header>

        <MatrixConfig matrix={matrix} setMatrix={setMatrix} />
        
        <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <PatternTranslator 
              pattern={pattern} 
              onPatternChange={handlePatternChange}
              result={pattern ? activeDecimalValue : ''} 
            />
          </div>
          <div className="md:col-span-2">
            <ConversionEngine 
              decimalValue={activeDecimalValue} 
              onDecimalChange={handleManualDecimalChange}
            />
          </div>
        </main>

      </div>

      <AnimatePresence>
        {isLabOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-slate-900/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl"
            >
              <button 
                onClick={() => setIsLabOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 bg-slate-100/80 backdrop-blur text-slate-500 hover:bg-rose-100 hover:text-rose-600 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <OperationsLab 
                onConvert={(resultadoLab) => {
                  handleManualDecimalChange(resultadoLab);          
                  setIsLabOpen(false);            
                }} 
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}