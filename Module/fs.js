const fs    = require('fs');
const data =fs.readFileSync('./Module/input.txt','utf8');
console.log(data);

const output = `ข้อมูลจากไฟล์ : ${data} \nบันทึกเมื่อ : ${new Date()}`;
fs.writeFileSync('./Module/output.txt',output);
console.log('บันทึกไฟล์เรียบร้อย');