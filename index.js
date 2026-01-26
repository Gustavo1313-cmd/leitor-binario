const path = require('path');
const AnzParser = require('./src/parser/AnzParser');
const { showFrModal } = require('./src/presentation/ConsoleModal');

const filePath = path.join(__dirname, 'data', 'samples', 'leitura_real.anz');

function main() {
    console.clear();
    console.log("--- RODANDO TESTE NO ARQUIVO REAL ---\n");

    try {
        const parser = new AnzParser();
        
        const resultado = parser.parse(filePath);

        if (resultado) {
            showFrModal(resultado);
        } else {
            console.log("⚠️ O Parser rodou, mas não conseguiu extrair dados.");
        }

    } catch (error) {
        console.error("❌ Erro fatal:", error.message);
    }
}

main();




