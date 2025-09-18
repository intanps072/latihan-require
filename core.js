const {error } = require ('console');
const fs = require ('fs');
const { console } = require('inspector');

// Menuliskan string ke file (sync)
// try {
  //  fs.writeFileSync('data/test.txt', 'Hello Shync');
    
// } catch(e) {
   //     console.log (e);
   // }

// Menuliskan string ke file (Async)
fs.writeFile('data/TextDecoderStream.txt', 'Hello Asynchoronous', (err) => {
    console.log(err);
});
 
// Membaca isi file
//Shync
// const data =fs.readFileSync ('data/test.txt');
//   console.log (data.toString());

// atau
const data1 = fs.readFileSync ('data/test.txt' , 'utf-8');
    console.log(data1);