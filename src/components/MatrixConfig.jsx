import { Key, ArrowLeftRight } from 'lucide-react';

export default function MatrixConfig({ matrix, setMatrix }) {
  
  // Modifica el número de la cédula (se queda en su posición)
  const handleValueChange = (index, newValue) => {
    if (/^\d?$/.test(newValue)) {
      const newMatrix = [...matrix];
      newMatrix[index].value = newValue === '' ? '' : parseInt(newValue, 10);
      setMatrix(newMatrix);
    }
  };

  // Modifica la letra asignada a la caja
  const handleLetterChange = (index, newLetter) => {
    const char = newLetter.toUpperCase();
    if (!/^[A-Z]?$/.test(char)) return; 

    const isDuplicate = matrix.some((item, i) => i !== index && item.letter === char && char !== '');
    if (isDuplicate) return; 

    const newMatrix = [...matrix];
    newMatrix[index].letter = char;
    setMatrix(newMatrix);
  };

  // CORRECCIÓN: Invierte solo las letras, manteniendo los valores en su lugar
  const invertLetters = () => {
    // 1. Extraemos solo las letras en el orden actual
    const currentLetters = matrix.map(item => item.letter);
    // 2. Las invertimos (A, B, C -> C, B, A)
    const invertedLetters = [...currentLetters].reverse();
    
    // 3. Creamos la nueva matriz manteniendo el 'value' original de cada posición
    const newMatrix = matrix.map((item, index) => ({
      ...item,
      letter: invertedLetters[index]
    }));

    setMatrix(newMatrix);
  };

  return (
    <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <Key className="w-5 h-5 text-slate-400" />
          <h2 className="text-lg font-bold text-slate-800">Configuración de Matriz (Cédula)</h2>
        </div>
        
        <button 
          onClick={invertLetters}
          className="flex items-center justify-center gap-2 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg transition-colors"
        >
          <ArrowLeftRight className="w-4 h-4" /> Invertir Letras (A ↔ H)
        </button>
      </div>
      
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-3 md:gap-4">
        {matrix.map((item, index) => (
          <div 
            key={item.id} 
            className="flex flex-col items-center justify-center p-3 border border-slate-100 rounded-xl bg-slate-50 transition-colors hover:border-slate-300 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500"
          >
            <input
              type="text"
              value={item.letter}
              onChange={(e) => handleLetterChange(index, e.target.value)}
              className="text-xs font-bold text-slate-400 mb-2 w-full text-center bg-transparent border-none outline-none focus:text-blue-600 focus:ring-0 p-0 uppercase"
              placeholder="-"
              maxLength={1}
            />
            
            <div className="w-6 h-px bg-slate-200 mb-2"></div>
            
            <input
              type="text"
              inputMode="numeric"
              value={item.value}
              onChange={(e) => handleValueChange(index, e.target.value)}
              className="w-full text-center text-2xl font-bold bg-transparent border-none outline-none focus:ring-0 text-slate-800 p-0"
              placeholder="0"
              maxLength={1}
            />
          </div>
        ))}
      </div>
    </section>
  );
}