const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(
  ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText, filename,
);
const { filterCatalog } = require('../lib/catalog.ts');
const { products } = require('../lib/products.ts');
const defaults = { family: 'All scents', brand: 'All brands', search: '', sort: 'featured' };
const names = (filters) => filterCatalog({ ...defaults, ...filters }).map(product => product.name);
for (const product of products) {
  assert.deepEqual(names({ family: product.family }), [product.name]);
}
assert.equal(names({}).length, 4);
assert.deepEqual(names({ brand: 'Rasasi' }), ['Hawas Ice', 'Hawas Diva']);
assert.deepEqual(names({ brand: 'Lattafa' }), ['Khamrah']);
assert.deepEqual(names({ brand: 'Armaf' }), ['Odyssey Marshmallow']);
assert.deepEqual(names({ search: '  VANILLA   armaf ' }), ['Odyssey Marshmallow']);
assert.deepEqual(names({ family: 'Fresh', brand: 'Armaf' }), []);
assert.deepEqual(names({ search: 'no matching fragrance' }), []);
assert.deepEqual(names({ sort: 'name-asc' }), ['Hawas Diva', 'Hawas Ice', 'Khamrah', 'Odyssey Marshmallow']);
assert.deepEqual(names({ sort: 'name-desc' }), ['Odyssey Marshmallow', 'Khamrah', 'Hawas Ice', 'Hawas Diva']);
assert.deepEqual(names({ sort: 'brand' }), ['Odyssey Marshmallow', 'Khamrah', 'Hawas Diva', 'Hawas Ice']);
// Unknown prices stay last in either direction; use temporary fixtures and restore them.
const originalSizes = products.map(product => product.sizes);
try {
  products[0].sizes = [{ ml: 5, price: 2000 }, { ml: 2, price: 800 }];
  products[1].sizes = [{ ml: 2, price: 1200 }];
  assert.deepEqual(names({ sort: 'price-low' }).slice(0, 2), ['Hawas Ice', 'Hawas Diva']);
  assert.deepEqual(names({ sort: 'price-high' }).slice(0, 2), ['Hawas Diva', 'Hawas Ice']);
  assert.deepEqual(names({ sort: 'price-high' }).slice(2), ['Khamrah', 'Odyssey Marshmallow']);
} finally {
  products.forEach((product, index) => { product.sizes = originalSizes[index]; });
}
assert.deepEqual(names({}), ['Hawas Ice', 'Hawas Diva', 'Khamrah', 'Odyssey Marshmallow']);
console.log('Catalog checks passed: categories, brands, search, combined filters, sorting and unknown prices.');
