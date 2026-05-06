import { useState, useMemo } from 'react';
import { Calculator, Plus, ArrowRight } from 'lucide-react';
import { 
  getMultiplicationProcedure, 
  getAdditionProcedure, 
  getSubtractionProcedure 
} from '../logic/operations';
import { convertDecimalToBaseSteps } from '../logic/conversions';

export default function OperationsLab({ onConvert }) {
  const [activeTab, setActiveTab] = useState('suma'); 
  const [inputs, setInputs] = useState(['2.56', '2.45']);
  const [viewBase, setViewBase] = useState(10); // Controla en qué base se ve el procedimiento

  const updateInput = (index, value) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  const addInput = () => setInputs([...inputs, '']);

  // 1. Convertimos los inputs en tiempo real a las 4 bases posibles
  const operandConversions = useMemo(() => {
     const validInputs = inputs.filter(v => v !== '' && !isNaN(v));
     return validInputs.map(val => ({
       10: val,
       2: convertDecimalToBaseSteps(val, 2, 5).finalResult,
       8: convertDecimalToBaseSteps(val, 8, 3).finalResult,
       16: convertDecimalToBaseSteps(val, 16, 2).finalResult,
     }));
  }, [inputs]);

  // 2. Generamos el procedimiento paso a paso EN LA BASE SELECCIONADA
  const procedure = useMemo(() => {
    if (!operandConversions || operandConversions.length < 2) return null;
    
    // Extraemos solo los números de la base que el usuario quiere ver
    const currentOperands = operandConversions.map(op => op[viewBase]);

    if (activeTab === 'multi') return getMultiplicationProcedure(currentOperands[0], currentOperands[1], viewBase);
    if (activeTab === 'suma') return getAdditionProcedure(currentOperands, viewBase);
    if (activeTab === 'resta') return getSubtractionProcedure(currentOperands[0], currentOperands[1], viewBase);
    
    return null;
  }, [operandConversions, activeTab, viewBase]);

  // 3. Calculamos la operación estricta en decimal para la tabla de traducciones inferior
  const decimalProcedure = useMemo(() => {
    if (!operandConversions || operandConversions.length < 2) return null;
    const decOperands = operandConversions.map(op => op[10]);
    if (activeTab === 'multi') return getMultiplicationProcedure(decOperands[0], decOperands[1], 10);
    if (activeTab === 'suma') return getAdditionProcedure(decOperands, 10);
    if (activeTab === 'resta') return getSubtractionProcedure(decOperands[0], decOperands[1], 10);
    return null;
  }, [operandConversions, activeTab]);

  const tableResult = useMemo(() => {
     if (!decimalProcedure) return null;
     const val = decimalProcedure.finalResult;
     return {
       10: val,
       2: convertDecimalToBaseSteps(val, 2, 5).finalResult,
       8: convertDecimalToBaseSteps(val, 8, 3).finalResult,
       16: convertDecimalToBaseSteps(val, 16, 2).finalResult,
     };
  }, [decimalProcedure]);

  return (
    <section className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col md:flex-row max-w-5xl mx-auto w-full">
      
      {/* Panel Izquierdo: Controles */}
      <div className="w-full md:w-1/3 bg-slate-50 p-6 border-r border-slate-200 flex flex-col">
        <div className="flex items-center gap-2 mb-6">
          <Calculator className="w-5 h-5 text-blue-600" />
          <h2 className="font-bold text-slate-800">Laboratorio Multi-Base</h2>
        </div>

        <div className="flex bg-slate-200/50 p-1 rounded-lg mb-6">
          {['Suma', 'Resta', 'Multi'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${
                activeTab === tab.toLowerCase() 
                  ? 'bg-white text-slate-800 shadow-sm' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="space-y-3 flex-grow">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Números a Operar (DEC)
          </label>
          {inputs.map((val, idx) => (
            <input
              key={idx}
              type="text"
              value={val}
              onChange={(e) => updateInput(idx, e.target.value)}
              className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          ))}
          {activeTab === 'suma' && (
            <button 
              onClick={addInput}
              className="w-full py-2 flex items-center justify-center gap-2 text-xs font-bold text-blue-600 border border-blue-200 bg-blue-50/50 rounded-lg hover:bg-blue-50 transition"
            >
              <Plus className="w-3 h-3" /> Agregar Número
            </button>
          )}
        </div>
      </div>

      {/* Panel Derecho: Pizarra y Traducciones */}
      <div className="w-full md:w-2/3 p-6 md:p-8 flex flex-col bg-white overflow-x-auto">
        
        {/* NUEVO: Selector de Base para la Pizarra */}
        <div className="flex flex-col items-center mb-8">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
            Idioma del Procedimiento
          </h3>
          <div className="bg-slate-100 p-1 rounded-xl inline-flex shadow-inner">
            {[
              { name: 'DEC', val: 10 },
              { name: 'BIN', val: 2 },
              { name: 'OCT', val: 8 },
              { name: 'HEX', val: 16 }
            ].map(b => (
              <button
                key={b.val}
                onClick={() => setViewBase(b.val)}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  viewBase === b.val 
                    ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-grow flex flex-col items-center justify-center min-h-[200px] mb-8">
          {procedure ? (
            <div className="font-mono text-2xl text-slate-700 tracking-widest flex flex-col items-end">
              
              {(procedure.type === 'suma' || procedure.type === 'resta') && (
                <>
                  <div className="text-right pb-3 border-b-2 border-slate-300 w-full mb-3 relative min-w-[150px]">
                    <span className="absolute left-0 bottom-3 text-slate-400 font-bold">
                      {procedure.operator}
                    </span>
                    {procedure.operands.map((op, idx) => (
                      <div key={idx}>{op}</div>
                    ))}
                  </div>
                  <div className="text-right text-blue-600 font-bold w-full">
                    {procedure.finalResult}
                  </div>
                </>
              )}

              {procedure.type === 'multi' && (
                <>
                  <div className="text-right pb-3 border-b-2 border-slate-300 w-full mb-3 relative min-w-[150px]">
                    <span className="absolute left-0 bottom-3 text-slate-400 font-bold">×</span>
                    <div>{procedure.num1}</div>
                    <div>{procedure.num2}</div>
                  </div>
                  <div className="text-right pb-3 border-b-2 border-slate-300 w-full mb-3">
                    {procedure.partialProducts.map((prod, idx) => (
                      <div key={idx} style={{ paddingRight: `${idx}ch` }}>
                        {prod}
                      </div>
                    ))}
                  </div>
                  <div className="text-right text-blue-600 font-bold w-full">
                    {procedure.finalResult}
                  </div>
                </>
              )}
            </div>
          ) : (
            <p className="text-sm text-slate-400 text-center">Ingresa valores válidos para ver el procedimiento.</p>
          )}
        </div>

        {/* Tabla de Traducción de Operandos */}
        {operandConversions && tableResult && operandConversions.length > 1 && (
          <div className="mt-auto border-t border-slate-100 pt-6">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
              Resumen de Equivalencias
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-600 whitespace-nowrap">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="pb-2 font-bold text-slate-800 pr-4">Decimal</th>
                    <th className="pb-2 font-bold text-slate-800 pr-4">Binario (5)</th>
                    <th className="pb-2 font-bold text-slate-800 pr-4">Octal (3)</th>
                    <th className="pb-2 font-bold text-slate-800">Hexadecimal (2)</th>
                  </tr>
                </thead>
                <tbody>
                  {operandConversions.map((op, i) => (
                    <tr key={i} className="border-b border-slate-50">
                      <td className="py-2 pr-4 font-bold">{op[10]}</td>
                      <td className="py-2 pr-4 font-mono">{op[2]}</td>
                      <td className="py-2 pr-4 font-mono">{op[8]}</td>
                      <td className="py-2 font-mono">{op[16]}</td>
                    </tr>
                  ))}
                  <tr className="bg-blue-50/50">
                    <td className="py-3 pr-4 font-bold text-blue-700 pl-2 rounded-l-lg">{tableResult[10]}</td>
                    <td className="py-3 pr-4 font-mono font-bold text-blue-700">{tableResult[2]}</td>
                    <td className="py-3 pr-4 font-mono font-bold text-blue-700">{tableResult[8]}</td>
                    <td className="py-3 font-mono font-bold text-blue-700 rounded-r-lg">{tableResult[16]}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        <button 
          onClick={() => decimalProcedure && onConvert && onConvert(decimalProcedure.finalResult)}
          disabled={!procedure}
          className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md"
        >
          Enviar Resultado al Motor Principal <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </section>
  );
}