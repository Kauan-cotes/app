import * as SQLite from 'expo-sqlite';

let promessa = null;

export function abrirBanco() {
  if (!promessa) promessa = iniciar();
  return promessa;
}

async function iniciar() {
  const db = await SQLite.openDatabaseAsync('moto.db');
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS config (chave TEXT PRIMARY KEY, valor TEXT);
    CREATE TABLE IF NOT EXISTS media_dia (dia INTEGER PRIMARY KEY, km REAL NOT NULL);
    CREATE TABLE IF NOT EXISTS itens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      km_alvo REAL NOT NULL,
      repetir REAL NOT NULL DEFAULT 0,
      avisado INTEGER NOT NULL DEFAULT 0
    );
    INSERT OR IGNORE INTO media_dia (dia, km) VALUES (0,10),(1,30),(2,34),(3,28),(4,32),(5,36),(6,15);
    INSERT OR IGNORE INTO config (chave, valor) VALUES ('km', '63100');
  `);
  return db;
}