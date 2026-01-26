const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data', 'samples', 'leitura_real.anz');

function hexDump(buffer, length) {
    const size = Math.min(buffer.length, length);
    console.log(`\n--- RAIO-X DO ARQUIVO (Primeiros ${size} bytes) ---`);
    console.log("Offset  | Heximadecimais (Bytes)                   | Texto ASCII");
    console.log("------- | ---------------------------------------- | -----------");

    for (let i = 0; i < size; i += 16) {
        const chunk = buffer.slice(i, i + 16);
        
        const hex = chunk.toString('hex').match(/.{1,2}/g).join(' ').toUpperCase().padEnd(48);
        
        const text = chunk.toString('ascii').replace(/[^\x20-\x7E]/g, '.'); 
        
        console.log(`0x${i.toString(16).padStart(4, '0')}  | ${hex} | ${text}`);
    }
}

try {
    const buffer = fs.readFileSync(filePath);
    hexDump(buffer, 512); 
} catch (error) {
    console.error("Erro ao ler arquivo:", error.message);
    console.log("DICA: Verifique se o nome do arquivo na linha 5 está igual ao da pasta data/samples/");
}