import { abrirBanco } from '../database/db';

class MediaRepository {
  async listar() {
    const db = await abrirBanco();
    const linhas = await db.getAllAsync('SELECT km FROM media_dia ORDER BY dia');
    return linhas.map((l) => l.km);
  }

  async salvar(dia, km) {
    const db = await abrirBanco();
    await db.runAsync('UPDATE media_dia SET km = ? WHERE dia = ?', [km, dia]);
  }
}

export default new MediaRepository();