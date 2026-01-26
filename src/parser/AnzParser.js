const fs = require('fs');

class AnzParser {
    
    // Extratores de informações
    extractStrings(buffer) {
        let extractedText = "";
        for (let i = 0; i < buffer.length; i++) {
            const byte = buffer[i];
            if (byte >= 32 && byte <= 126) {
                extractedText += String.fromCharCode(byte);
            } else {
                extractedText += "\n";
            }
        }
        
        return extractedText.split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 1);
    }

    parse(filePath) {
        try {
            const buffer = fs.readFileSync(filePath);
            const strings = this.extractStrings(buffer);

            //Achar etiqueta
            const indexEtiqueta = strings.findIndex(s => s.match(/^\*[A-Z0-9]{30,}$/) || s.match(/^[A-Z0-9]{30,}$/));
            
            if (indexEtiqueta === -1) {
                console.warn(`[AnzParser] Etiqueta não encontrada em: ${filePath}`);
                return null;
            }

            const etiqueta = strings[indexEtiqueta];
            let linha = strings[indexEtiqueta + 1];
            
            //Busca por data e hora.
            const searchWindow = strings.slice(indexEtiqueta, indexEtiqueta + 15);
            
            const dataRaw = searchWindow.find(s => /^\d{8}$/.test(s));
            const horaRaw = searchWindow.find(s => /^\d{6}$/.test(s));

            let operadorNome = "Desconhecido";
            
            const indicesLinha = strings
                .map((e, i) => e === linha ? i : -1)
                .filter(i => i !== -1);

            if (indicesLinha.length > 1) {
                const lastIndex = indicesLinha[indicesLinha.length - 1];
                const candidate = strings[lastIndex + 1];

                //Validação básica se é um nome.
                if (candidate && candidate.length > 3 && !/^\d+$/.test(candidate)) {
                    operadorNome = candidate;
                } else {
                    const secondIndex = indicesLinha[1];
                    const candidate2 = strings[secondIndex + 1];
                    if (candidate2 && candidate2.length > 3) {
                        operadorNome = candidate2;
                    }
                }
            }

            const temErroReal = strings.some(s => 
                (s.includes("NOK") || s.includes("REPROVADO")) && 
                !s.includes("NOK sections = 0") && 
                !s.includes("NOK sections = 0")    
            );
            
            const temAprovacaoExplicita = strings.some(s => s.includes("Additional Cut OK") || s.includes("Corte adicional ok"));

            let statusFinal = "APROVADO";
            if (temErroReal) statusFinal = "REPROVADO";

            return {
                linha: linha || "Não Identificada",
                etiqueta: etiqueta,
                data: this.formatDate(dataRaw, horaRaw),
                dataProcesso: this.formatDate(dataRaw, horaRaw),
                responsavel: operadorNome.replace(/[.]/g, ''), 
                operador: operadorNome.replace(/[.]/g, ''),
                status: statusFinal
            };

        } catch (error) {
            console.error(`Erro fatal ao ler arquivo ${filePath}:`, error.message);
            return null;
        }
    }

    formatDate(dateStr, timeStr) {
        // Validação estrita
        if (!dateStr || !timeStr || dateStr.length !== 8 || timeStr.length !== 6) {
            return "Data N/A";
        }
        
        try {
            const ano = dateStr.substring(0, 4);
            const mes = dateStr.substring(4, 6);
            const dia = dateStr.substring(6, 8);
            
            const hora = timeStr.substring(0, 2);
            const min = timeStr.substring(2, 4);
            const seg = timeStr.substring(4, 6);
            
            return `${dia}/${mes}/${ano} às ${hora}:${min}:${seg}`;
        } catch (e) {
            return "Erro Format";
        }
    }
}

module.exports = AnzParser;