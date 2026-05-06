// src/logic/conversions.js

export const convertDecimalToBaseSteps = (decimalStr, targetBase, sigFigs = 5) => {
  // Manejo seguro de entradas vacías o inválidas
  if (!decimalStr || isNaN(parseFloat(decimalStr))) {
    return { finalResult: '---', steps: { divisions: [], multiplications: [] } };
  }

  // Separar parte entera y decimal
  const parts = String(decimalStr).replace(',', '.').split('.');
  let intVal = parseInt(parts[0] || '0', 10);
  let fracVal = parts[1] ? parseFloat(`0.${parts[1]}`) : 0;

  const divisions = [];
  const multiplications = [];
  let resultInt = '';
  let resultFrac = '';

  // 1. Algoritmo Parte Entera (Divisiones Sucesivas)
  if (intVal === 0) {
    resultInt = '0';
  } else {
    let current = Math.abs(intVal);
    while (current > 0) {
      const remainder = current % targetBase;
      const quotient = Math.floor(current / targetBase);
      divisions.push({ dividend: current, divisor: targetBase, quotient, remainder });
      resultInt = remainder.toString(targetBase).toUpperCase() + resultInt;
      current = quotient;
    }
    if (intVal < 0) resultInt = '-' + resultInt;
  }

  // 2. Algoritmo Parte Decimal (Multiplicaciones Sucesivas)
  if (fracVal > 0) {
    let currentFrac = fracVal;
    for (let i = 0; i < sigFigs; i++) {
      // Si llegamos a un 0 exacto, detenemos el cálculo para no procesar de más
      if (currentFrac === 0) break;
      
      const product = currentFrac * targetBase;
      const digit = Math.floor(product);
      
      multiplications.push({ 
        // Number() remueve los ceros a la derecha innecesarios pero mantiene la precisión
        multiplier: Number(currentFrac.toFixed(5)).toString(), 
        base: targetBase, 
        result: Number(product.toFixed(5)).toString(), 
        digit: digit.toString(targetBase).toUpperCase() 
      });
      
      resultFrac += digit.toString(targetBase).toUpperCase();
      
      // Aseguramos precisión matemática para el siguiente ciclo evitando el error de coma flotante de JS
      currentFrac = parseFloat((product - digit).toFixed(5));
    }
  }

  const finalResult = resultFrac ? `${resultInt}.${resultFrac}` : resultInt;

  return {
    finalResult,
    steps: {
      divisions,
      multiplications
    }
  };
};