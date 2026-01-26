const readline = require('readline');

function showFrModal(dados) {
    const reset = "\x1b[0m";
    const green = "\x1b[32m";
    const red = "\x1b[31m";
    const yellow = "\x1b[33m";
    const cyan = "\x1b[36m";

    let statusColor = dados.status === 'APROVADO' ? green : red;

    console.log("\n" + "=".repeat(50));
    console.log("       LEITURA DE ARQUIVO .BIN       ");
    console.log("=".repeat(50));

    console.log(`Linha de Produção  : ${dados.linha || 'N/A'}`);
    console.log(`Etiqueta           : ${yellow}${dados.etiqueta || 'N/A'}${reset}`);
    
    console.log(`Data do Processo   : ${dados.dataProcesso || dados.data || 'Data Inválida'}`);
    
    console.log(`Responsável        : ${dados.responsavel || dados.operador || 'Desconhecido'}`);
    console.log(`Status Final       : [${statusColor}${dados.status || 'STATUS'}${reset}]`);
    
    console.log("=".repeat(50) + "\n");

    console.log("[1] Ler novo arquivo");
    console.log("[0] Sair");
    console.log("\nOpção: ");
}

module.exports = { showFrModal };
