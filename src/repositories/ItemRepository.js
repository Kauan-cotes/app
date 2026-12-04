import { abrirBanco } from '../database/db';

class ItemRepository {
  async listar() {
    const db = await abrirBanco();
    return db.getAllAsync('SELECT * FROM itens ORDER BY km_alvo');
  }

  async criar(nome, kmAlvo, repetir) {
    if (!nome || !(kmAlvo > 0)) throw new Error('Informe nome e km de troca.');
    const db = await abrirBanco();
    await db.runAsync('INSERT INTO itens (nome, km_alvo, repetir) VALUES (?, ?, ?)', [nome, kmAlvo, repetir || 0]);
  }

  async remover(id) {
    const db = await abrirBanco();
    await db.runAsync('DELETE FROM itens WHERE id = ?', [id]);
  }

  // Reinicia a contagem se o item se repete; senão remove.
  async concluir(id, kmAtual) {
    const db = await abrirBanco();
    const item = await db.getFirstAsync('SELECT * FROM itens WHERE id = ?', [id]);
    if (!item) return;
    if (item.repetir > 0) {
      await db.runAsync('UPDATE itens SET km_alvo = ?, avisado = 0 WHERE id = ?', [kmAtual + item.repetir, id]);
    } else {
      await this.remover(id);
    }
  }

  async marcarAvisado(id) {
    const db = await abrirBanco();
    await db.runAsync('UPDATE itens SET avisado = 1 WHERE id = ?', [id]);
  }
}

export default new ItemRepository();