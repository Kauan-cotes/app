import { abrirBanco } from '../database/db';

class ConfigRepository {
  async buscar(chave, padrao) {
    const db = await abrirBanco();
    const linha = await db.getFirstAsync('SELECT valor FROM config WHERE chave = ?', [chave]);
    return linha ? linha.valor : padrao;
  }

  async salvar(chave, valor) {
    const db = await abrirBanco();
    await db.runAsync('INSERT OR REPLACE INTO config (chave, valor) VALUES (?, ?)', [chave, String(valor)]);
  }
}

export default new ConfigRepository();