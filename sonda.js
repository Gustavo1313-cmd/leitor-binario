const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data', 'samples', 'leitura_real.anz');

try {
    const buffer = fs.readFileSync(filePath);
    console.log(`\n--- SONDA DE TEXTO (Tamanho total: ${buffer.length} bytes) ---`);
    console.log("Procurando dados escondidos...\n");

    let extractedText = "";
    
    for (let i = 0; i < buffer.length; i++) {
        const byte = buffer[i];
        
        if (byte >= 32 && byte <= 126) {
            extractedText += String.fromCharCode(byte);
        } else {
            extractedText += "\n";
        }
    }

    const lines = extractedText.split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 3);

    lines.forEach((line, index) => {
        console.log(`[${index}] ${line}`);
    });

} catch (error) {
    console.error("Erro fatal:", error.message);
}