import { useState, useMemo } from 'react';
import { Settings2, ChevronRight, Edit2 } from 'lucide-react';
import { convertDecimalToBaseSteps } from '../logic/conversions';
import ProcedureModal from './ProcedureModal';

// Eliminamos 'sigFigs' de aquí
export default function ConversionEngine({ decimalValue, onDecimalChange }) {
  const [modalData, setModalData] = useState({ isOpen: false, baseName: '', data: null });

  const conversions = useMemo(() => {
    return {
      binary: convertDecimalToBaseSteps(decimalValue, 2, 5),
      octal: convertDecimalToBaseSteps(decimalValue, 8, 3),
      hex: convertDecimalToBaseSteps(decimalValue, 16, 2)
    };
  }, [decimalValue]);

  const openModal = (baseName, data) => {
    setModalData({ isOpen: true, baseName, data });
  };

  return (
    <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 h-full flex flex-col relative">
      <div className="flex items-center gap-3 mb-6">
        <Settings2 className="w-5 h-5 text-slate-400" />
        <h2 className="text-lg font-bold text-slate-800">Motor de Conversión</h2>
      </div>

      <div className="mb-8 p-6 bg-slate-50 border border-slate-200 rounded-xl focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all relative group">
        <label className="block text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest">
          Base de Entrada: Decimal (Editable)
        </label>
        <div className="flex items-center">
          <input
            type="text"
            value={decimalValue}
            onChange={(e) => onDecimalChange(e.target.value)}
            placeholder="0.00"
            className="w-full text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight bg-transparent border-none focus:outline-none focus:ring-0 p-0"
          />
          <Edit2 className="w-5 h-5 text-slate-300 group-focus-within:text-blue-500 absolute right-6 top-1/2 -translate-y-1/2 transition-colors" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
        <ConversionCard 
          title="BINARIO (Base 2)" 
          value={conversions.binary.finalResult}
          onDetail={() => openModal('Binario', conversions.binary)}
          className="md:col-span-2"
        />
        <ConversionCard 
          title="OCTAL (Base 8)" 
          value={conversions.octal.finalResult}
          onDetail={() => openModal('Octal', conversions.octal)}
        />
        <ConversionCard 
          title="HEXADECIMAL (Base 16)" 
          value={conversions.hex.finalResult}
          onDetail={() => openModal('Hexadecimal', conversions.hex)}
        />
      </div>

      <ProcedureModal 
        isOpen={modalData.isOpen} 
        onClose={() => setModalData({ ...modalData, isOpen: false })}
        baseName={modalData.baseName}
        data={modalData.data}
      />
    </section>
  );
}

function ConversionCard({ title, value, onDetail, className = '' }) {
  return (
    <div className={`p-5 rounded-xl border border-slate-200 flex flex-col justify-between hover:border-blue-300 transition-colors ${className}`}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{title}</h3>
        <button 
          onClick={onDetail}
          className="flex items-center gap-1 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded-md transition-colors"
        >
          Detalle <ChevronRight className="w-3 h-3" />
        </button>
      </div>
      <span className="text-2xl font-bold text-slate-800 break-all">
        {value}
      </span>
    </div>
  );
}