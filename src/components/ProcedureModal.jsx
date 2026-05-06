import { motion, AnimatePresence } from 'framer-motion';

export default function ProcedureModal({ isOpen, onClose, baseName, data }) {
  if (!isOpen || !data) return null;

  const baseNumber = data.targetBase || (baseName === 'Binario' ? 2 : baseName === 'Octal' ? 8 : 16);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="bg-white w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl shadow-2xl p-6 md:p-8"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800">Procedimiento {baseName}</h2>
            <button onClick={onClose} className="p-2 text-slate-400 bg-slate-100 rounded-lg hover:bg-slate-200 hover:text-slate-700 transition">
              ✕
            </button>
          </div>

          {/* Renderizado de Divisiones (ESTILO MANUAL CLÁSICO MEJORADO) */}
          <div className="mb-8">
            <h3 className="text-xs font-semibold text-slate-400 tracking-wider mb-4 uppercase">Parte Entera (Divisiones)</h3>
            <div className="p-6 bg-slate-50/50 rounded-xl border border-slate-100 font-mono text-sm overflow-x-auto">
              
              {data.steps.divisions.length > 0 ? (
                <div className="flex flex-col items-start min-w-max">
                  
                  {/* Fila 0: Dividendo inicial y su divisor */}
                  <div className="flex items-end mb-0">
                    <span className="w-8 text-right mr-2 text-transparent select-none">(0)</span> {/* Espaciador invisible ajustado */}
                    <span className="w-16 text-right text-slate-800 font-bold">{data.steps.divisions[0].dividend}</span>
                    <div className="border-l-[1.5px] border-b-[1.5px] border-slate-400 px-3 py-1 ml-2">
                      <span className="text-blue-600 font-bold">{data.steps.divisions[0].divisor}</span>
                    </div>
                  </div>

                  {/* Resto de las filas: Resto con paréntesis (izq), Cociente (centro), Nuevo Divisor (der) */}
                  {data.steps.divisions.map((step, idx) => (
                    <div key={idx} className="flex items-end mb-0 ml-[calc(var(--offset)*2.5rem)]" style={{ '--offset': idx + 1 }}>
                      
                      <span className="w-8 text-right mr-2 text-rose-500 font-bold">
                        ({step.remainder.toString(baseNumber).toUpperCase()})
                      </span>
                      
                      <span className="w-16 text-right text-slate-800 font-bold">
                        {step.quotient}
                      </span>
                      
                      {step.quotient > 0 ? (
                        <div className="border-l-[1.5px] border-b-[1.5px] border-slate-400 px-3 py-1 ml-2">
                          <span className="text-blue-600 font-bold">{step.divisor}</span>
                        </div>
                      ) : (
                        <div className="bg-blue-100 px-3 py-1 ml-2 rounded-md">
                          <span className="text-blue-600 font-bold">0</span>
                        </div>
                      )}

                    </div>
                  ))}
                </div>
              ) : (
                <span className="text-slate-400 font-bold">0</span>
              )}

            </div>
          </div>

          {/* Renderizado de Multiplicaciones */}
          {data.steps.multiplications.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-slate-400 tracking-wider mb-4 uppercase">Parte Decimal (Multiplicaciones)</h3>
              <div className="space-y-2 font-mono text-sm">
                {data.steps.multiplications.map((step, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="flex gap-2 md:gap-4 flex-wrap">
                      <span>{step.multiplier}</span>
                      <span className="text-slate-400">×</span>
                      <span className="text-blue-600 font-bold">{step.base}</span>
                      <span className="text-slate-400">=</span>
                      <span>{step.result}</span>
                    </div>
                    <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-md font-bold text-xs whitespace-nowrap">
                      Dígito: {step.digit}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}