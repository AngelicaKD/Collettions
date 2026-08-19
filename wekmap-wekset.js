const cache = new WeakMap();

function heavyComputation(obj) {
  if (cache.has(obj)) {
    console.log('Беремо з кешу');
    return cache.get(obj);
  }

  console.log('Рахуємо (важка операція)...');
  // імітація "важких обчислень"
  let result = 0;
  for (let key in obj) {
    result += String(obj[key]).length;
  }
  result *= 1000;

  cache.set(obj, result);
  return result;
}



const processed = new WeakSet();

function processObject(obj) {
  if (processed.has(obj)) {
    console.log('Цей об\'єкт вже оброблено, пропускаємо');
    return;
  }

  console.log('Обробляємо об\'єкт...');
  // тут якась логіка обробки
  obj.processedAt = Date.now();

  processed.add(obj);
}