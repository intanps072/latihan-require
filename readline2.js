
const readln = require ('readline');
const rl2 = readln.createInterface ({
    input : process.stdin,
    output : process.stdout,

});

rl2.question ('Masukkan Nama Anda : ', (nama) => {
    rl2.question ('Masukkan no.Hp : ', (nohp) => {
        console.log (`Terimakasih ${nama}`)
        rl2.close();
    })
    
}); 