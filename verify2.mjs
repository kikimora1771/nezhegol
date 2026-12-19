import fs from 'fs';
const c = fs.readFileSync('catalog.html', 'utf-8');
console.log('Total <picture> tags:', (c.match(/<picture>/g) || []).length);
console.log('Total <img class="card__image"', (c.match(/<img class="card__image"/g) || []).length);
console.log('Smetana 15% picture:', c.includes('smetana-15-500.avif') ? '✓' : '✗');
['smetana-15-500','smetana-20-500','curd-5-400','curd-9-400','curd-18-200','butter-72-180','kefir-25-1kg','milk-25-1l','milk-25-500ml','curd-5-5kg','curd-9-5kg','curd-18-10kg','butter-72-5kg','butter-82-10kg','kefir-iodine-1kg','kefir-35-1kg','milk-iodine-1l','smetana-15-300','smetana-20-300'].forEach(f => {
  console.log(f, c.includes(f+'.avif') ? '✓' : '✗');
});