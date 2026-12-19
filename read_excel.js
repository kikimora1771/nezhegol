const XLSX = require('xlsx');
const path = require('path');
const filePath = path.join(__dirname, 'Перечень продукции  (1).xlsx');
const wb = XLSX.readFile(filePath);
wb.SheetNames.forEach(name => {
    console.log('=== Sheet:', name, '===');
    const ws = wb.Sheets[name];
    const data = XLSX.utils.sheet_to_json(ws, {header: 1});
    data.forEach(row => console.log(row));
});