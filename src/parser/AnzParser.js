class AnzParser {
    parse(buffer) {
        if (!buffer) throw new Error('Buffer vazio');

        const content = buffer.toString('latin1');

        const result = {
            linha: "Linha Não Identificada",
            etiqueta: "N/A", 
            dataHora: "N/A",
            operador: "Desconhecido",
            status: "Indefinido"
        };

        const linhaMatch = content.match(/Fiat.{0,30}?(\b2810\b|\b3630\b|X1H|X6H)/i);
        if (linhaMatch) {
            result.linha = `Fiat ${linhaMatch[1].toUpperCase()}`;
        } else {
            const codigoIsolado = content.match(/(\b2810\b|\b3630\b|X1H|X6H)/i);
            if (codigoIsolado) result.linha = `Fiat ${codigoIsolado[1].toUpperCase()}`;
        }

        const idMatch = content.match(/(\d{4}[0-9A-Z]{30,})/);
        if (idMatch) result.etiqueta = idMatch[1];

        const datePattern = /(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])/;

        const dateTimeCombined = content.match(new RegExp(`${datePattern.source}\\s+(\\d{2})(\\d{2})(\\d{2})`));
        
        const dateMatch = content.match(datePattern);
        
        const timeMatch = content.match(/(\d{2})(\d{2})(\d{2})(?=\=)/);

        if (dateTimeCombined) {
             const [_, ano, mes, dia, hora, min, seg] = dateTimeCombined;
             result.dataHora = `${dia}/${mes}/${ano} às ${hora}:${min}:${seg}`;
        } else if (dateMatch) {
            const [_, ano, mes, dia] = dateMatch;
            const horaFormatada = timeMatch ? `${timeMatch[1]}:${timeMatch[2]}:${timeMatch[3]}` : "00:00:00";
            result.dataHora = `${dia}/${mes}/${ano} às ${horaFormatada}`; 
        }

        const opMatch = content.match(/(Engineer|Operator|Admin)/i);
        if (opMatch) result.operador = opMatch[1];

        const isOk = content.includes("Corte adicional ok") || content.includes("NOK sections = 0");
        result.status = isOk ? "Aprovado" : "Reprovado";

        return result;
    }
}

module.exports = AnzParser;

