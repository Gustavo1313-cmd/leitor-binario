const fs = require('fs');
const path = require('path');

class FileLoader {
    load(filePath) {

        if (!filePath) {
            throw new Error('Caminho do arquivo não encontrado');
        }

        const extension = path.extname(filePath);
        if (extension !== '.anz' && extension !== '.bin') {
            throw new Error('Formato inválido. Apenas arquivos .anz ou .bin aceitos');
        }

        if (!fs.existsSync(filePath)) {
            throw new Error('Arquivo não encontrado no disco');
        }

        const buffer = fs.readFileSync(filePath);
        return buffer;
    }
}

module.exports = FileLoader;



