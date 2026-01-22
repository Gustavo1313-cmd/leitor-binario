const FileLoader = require('./src/input/FileLoader');
const AnzParser = require('./src/parser/AnzParser');
const { showFrModal } = require('./src/presentation/ConsoleModal');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function main() {
    rl.question('Informe o caminho do arquivo .anz: ', (filePath) => {
        const cleanPath = filePath.replace(/['"&]/g, '').trim();
        
        if (!cleanPath) return main(); 

        try {
            const loader = new FileLoader();
            const parser = new AnzParser();

            process.stdout.write("Processando...");
            
            const buffer = loader.load(cleanPath);
            const data = parser.parse(buffer);

            showMenu(data);

        } catch (error) {
            console.error(`\n❌ Erro: ${error.message}`);
            setTimeout(main, 1000);
        }
    });
}

function showMenu(data) {
    showFrModal(data);

    rl.question('\nOpção: ', (opt) => {
        if (opt === '1') {
            console.clear();
            main();
        } else if (opt === '0') {
            console.log("Encerrando...");
            rl.close();
            process.exit(0);
        } else {
            showMenu(data); 
        }
    });
}

console.clear();
main();





