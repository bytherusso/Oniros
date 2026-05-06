// src/logic/operations.js

export const getMultiplicationProcedure = (num1Str, num2Str, base = 10) => {
  if (!num1Str || !num2Str || num1Str === '---' || num2Str === '---') return null;

  const dec1 = num1Str.includes('.') ? num1Str.split('.')[1].length : 0;
  const dec2 = num2Str.includes('.') ? num2Str.split('.')[1].length : 0;
  const totalDecimals = dec1 + dec2;

  const n1Str = num1Str.replace('.', '');
  const n2Str = num2Str.replace('.', '');
  
  const n1 = parseInt(n1Str, base);
  if (isNaN(n1)) return null;
  
  const partialProducts = [];
  // Multiplicamos dígito por dígito respetando la base
  for (let i = n2Str.length - 1; i >= 0; i--) {
    const digit = parseInt(n2Str[i], base);
    const product = n1 * digit;
    partialProducts.push(product.toString(base).toUpperCase());
  }

  const n2 = parseInt(n2Str, base);
  const rawResultInt = n1 * n2;
  let rawResultStr = rawResultInt.toString(base).toUpperCase();
  
  // Rellenamos con ceros si el resultado es más corto que los decimales requeridos
  while (rawResultStr.length <= totalDecimals) {
    rawResultStr = '0' + rawResultStr;
  }
  
  let finalResult = rawResultStr;
  if (totalDecimals > 0) {
    const insertPos = rawResultStr.length - totalDecimals;
    finalResult = rawResultStr.slice(0, insertPos) + '.' + rawResultStr.slice(insertPos);
  }
  
  // Limpieza de ceros inútiles a la derecha
  if (finalResult.includes('.')) {
    finalResult = finalResult.replace(/0+$/, '').replace(/\.$/, '');
  }
  if (!finalResult) finalResult = '0';

  return {
    type: 'multi',
    operator: '×',
    num1: num1Str.toUpperCase(),
    num2: num2Str.toUpperCase(),
    dec1,
    dec2,
    totalDecimals,
    partialProducts,
    finalResult
  };
};

export const getAdditionProcedure = (numbers, base = 10) => {
  const validNumbers = numbers.filter(n => n && n !== '---');
  if (validNumbers.length < 2) return null;

  const maxDecimals = Math.max(...validNumbers.map(n => 
    n.includes('.') ? n.split('.')[1].length : 0
  ));

  const formattedOperands = validNumbers.map(n => {
    let [intP, decP = ''] = n.split('.');
    while (decP.length < maxDecimals) decP += '0';
    return decP ? `${intP}.${decP}` : intP;
  });
  
  let sumInt = 0;
  for (const op of formattedOperands) {
     const val = parseInt(op.replace('.', ''), base);
     if(isNaN(val)) return null;
     sumInt += val;
  }

  let rawResultStr = sumInt.toString(base).toUpperCase();
  while (rawResultStr.length <= maxDecimals) {
    rawResultStr = '0' + rawResultStr;
  }

  let finalResult = rawResultStr;
  if (maxDecimals > 0) {
    const insertPos = rawResultStr.length - maxDecimals;
    finalResult = rawResultStr.slice(0, insertPos) + '.' + rawResultStr.slice(insertPos);
  }
  
  if (finalResult.includes('.')) {
    finalResult = finalResult.replace(/0+$/, '').replace(/\.$/, '');
  }
  if (!finalResult) finalResult = '0';

  return {
    type: 'suma',
    operator: '+',
    operands: formattedOperands.map(o => o.toUpperCase()),
    finalResult,
    maxDecimals
  };
};

export const getSubtractionProcedure = (num1Str, num2Str, base = 10) => {
  if (!num1Str || !num2Str || num1Str === '---' || num2Str === '---') return null;

  const maxDecimals = Math.max(
    num1Str.includes('.') ? num1Str.split('.')[1].length : 0,
    num2Str.includes('.') ? num2Str.split('.')[1].length : 0
  );

  const formatOp = (n) => {
    let [intP, decP = ''] = n.split('.');
    while (decP.length < maxDecimals) decP += '0';
    return decP ? `${intP}.${decP}` : intP;
  };

  const formattedNum1 = formatOp(num1Str);
  const formattedNum2 = formatOp(num2Str);

  const val1 = parseInt(formattedNum1.replace('.', ''), base);
  const val2 = parseInt(formattedNum2.replace('.', ''), base);
  if (isNaN(val1) || isNaN(val2)) return null;
  
  let diffInt = val1 - val2;
  let isNegative = diffInt < 0;
  diffInt = Math.abs(diffInt);

  let rawResultStr = diffInt.toString(base).toUpperCase();
  while (rawResultStr.length <= maxDecimals) {
    rawResultStr = '0' + rawResultStr;
  }

  let finalResult = rawResultStr;
  if (maxDecimals > 0) {
    const insertPos = rawResultStr.length - maxDecimals;
    finalResult = rawResultStr.slice(0, insertPos) + '.' + rawResultStr.slice(insertPos);
  }
  
  if (finalResult.includes('.')) {
    finalResult = finalResult.replace(/0+$/, '').replace(/\.$/, '');
  }
  if (!finalResult) finalResult = '0';
  if (isNegative && finalResult !== '0') finalResult = '-' + finalResult;

  return {
    type: 'resta',
    operator: '-',
    operands: [formattedNum1.toUpperCase(), formattedNum2.toUpperCase()],
    finalResult,
    maxDecimals
  };
};