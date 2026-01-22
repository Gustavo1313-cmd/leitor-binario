const cyan = "\x1b[36m";
const green = "\x1b[32m";
const red = "\x1b[31m";
const reset = "\x1b[0m";
const yellow = "\x1b[33m";
const whiteBold = "\x1b[1m";

function showFrModal(data) {
    console.clear();
    const statusColor = data.status === 'Aprovado' ? green : red;

    console.log("          LEITURA DE ARQUIVO .ANZ      " + reset);

    console.log(` Linha de Produção    : ${whiteBold}${data.linha}${reset}`);
    
    console.log(` Etiqueta   : ${yellow}${data.etiqueta}${reset}`);
    
    console.log(` Data do Processo     : ${data.dataHora}`);
    console.log(` Responsável          : ${data.operador}`);
    
    console.log(` Status Final         :${statusColor} [${data.status.toUpperCase()}]${reset}\n`);

    console.log(" [1] Ler novo arquivo");
    console.log(" [0] Sair");
}

module.exports = { showFrModal };
