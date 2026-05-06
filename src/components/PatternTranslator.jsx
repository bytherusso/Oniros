import { FileText } from 'lucide-react';

export default function PatternTranslator({ pattern, onPatternChange, result }) {
  return (
    <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="w-5 h-5 text-slate-400" />
        <h2 className="text-lg font-bold text-slate-800">Traductor de Patrones</h2>
      </div>

      <div className="flex-grow flex flex-col justify-center mb-8">
        <label className="block text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest">
          Ingresa el patrón de letras
        </label>
        <input
          type="text"
          value={pattern}
          onChange={(e) => onPatternChange(e.target.value)}
          placeholder="Ej: bfgd.ca"
          className="w-full p-3 md:p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-700 font-medium"
        />
      </div>

      <div className="mt-auto p-5 bg-slate-50 rounded-xl border border-slate-100 transition-opacity">
        <span className="block text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest">
          Equivalencia Decimal
        </span>
        <span className="text-3xl md:text-4xl font-bold text-slate-900 truncate block">
          {result || '0'}
        </span>
      </div>
    </section>
  );
}