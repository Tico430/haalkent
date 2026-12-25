// SQLite salvo no IndexedDB do navegador.
const caminhoSQLite = "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/";
let SQL;
let localBanco;
let esquema;

async function iniciarBanco() {
  SQL = await initSqlJs({
    locateFile: arquivo => caminhoSQLite + arquivo
  });

  const resposta = await fetch("./database.sql");
  if (!resposta.ok) throw new Error("Não foi possível carregar o arquivo SQL.");
  esquema = await resposta.text();

  localBanco = await new Promise((resolve, reject) => {
    const pedido = indexedDB.open("haalkent-agenda", 1);
    pedido.onupgradeneeded = function() {
      pedido.result.createObjectStore("banco");
    };
    pedido.onsuccess = () => resolve(pedido.result);
    pedido.onerror = () => reject(pedido.error);
  });

  await usarBanco("readwrite", db => db.run(esquema));
}

function usarBanco(modo, operacao) {
  return new Promise((resolve, reject) => {
    const transacao = localBanco.transaction("banco", modo);
    const arquivos = transacao.objectStore("banco");
    const pedido = arquivos.get("agenda.sqlite");
    let resultado;
    let erro;

    pedido.onsuccess = function() {
      let db;
      try {
        const bytes = pedido.result;
        db = bytes ? new SQL.Database(bytes) : new SQL.Database();
        db.run("PRAGMA foreign_keys = ON");
        resultado = operacao(db);
        if (modo === "readwrite") {
          arquivos.put(db.export(), "agenda.sqlite");
        }
      } catch (e) {
        erro = e;
        transacao.abort();
      } finally {
        if (db) db.close();
      }
    };

    transacao.oncomplete = () => resolve(resultado);
    transacao.onabort = () => reject(erro || transacao.error || new Error("Banco local indisponível."));
    transacao.onerror = () => reject(erro || transacao.error);
  });
}

function consultar(db, comando, parametros = []) {
  const stmt = db.prepare(comando);
  const linhas = [];
  try {
    stmt.bind(parametros);
    while (stmt.step()) linhas.push(stmt.getAsObject());
  } finally {
    stmt.free();
  }
  return linhas;
}

function usuarioDaSessao(db) {
  return consultar(db, "SELECT u.id, u.nome FROM usuarios u JOIN sessao s ON s.user_id = u.id WHERE s.id = 1")[0] || null;
}

function abrirSessao(db, usuarioId) {
  db.run("INSERT OR REPLACE INTO sessao (id, user_id) VALUES (1, ?)", [usuarioId]);
}

async function hashSenha(senha, salt) {
  const chave = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(senha), "PBKDF2", false, ["deriveBits"]
  );
  const bytesSalt = Uint8Array.from(salt.match(/../g), byte => parseInt(byte, 16));
  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: bytesSalt,
    iterations: 600000,
    hash: "SHA-256"
  }, chave, 256);

  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
}

async function cadastrarPerfil(nome, senha) {
  const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, "0")).join("");
  const hash = await hashSenha(senha, salt);

  return usarBanco("readwrite", db => {
    if (consultar(db, "SELECT id FROM usuarios WHERE nome = ?", [nome]).length) {
      throw new Error("Já existe um perfil com esse nome.");
    }
    db.run("INSERT INTO usuarios (nome, senha_hash, salt) VALUES (?, ?, ?)", [nome, hash, salt]);
    const usuario = consultar(db, "SELECT id, nome FROM usuarios WHERE id = last_insert_rowid()")[0];
    abrirSessao(db, usuario.id);
    return usuario;
  });
}

async function entrarPerfil(nome, senha) {
  const usuario = await usarBanco("readonly", db =>
    consultar(db, "SELECT id, nome, senha_hash, salt FROM usuarios WHERE nome = ?", [nome])[0]
  );

  if (!usuario || await hashSenha(senha, usuario.salt) !== usuario.senha_hash) {
    throw new Error("Nome de usuário ou senha incorretos.");
  }

  return usarBanco("readwrite", db => {
    abrirSessao(db, usuario.id);
    return { id: usuario.id, nome: usuario.nome };
  });
}

function sairPerfil() {
  return usarBanco("readwrite", db => db.run("DELETE FROM sessao WHERE id = 1"));
}

function lerAgenda() {
  return usarBanco("readonly", db => {
    const usuario = usuarioDaSessao(db);
    const tarefas = usuario ? consultar(db,
      "SELECT id, texto, concluida FROM tarefas WHERE user_id = ? ORDER BY id DESC",
      [usuario.id]
    ) : [];
    return { usuario, tarefas };
  });
}

function alterarTarefas(usuarioId, comando, parametros) {
  return usarBanco("readwrite", db => {
    const usuario = usuarioDaSessao(db);
    if (!usuario || usuario.id !== usuarioId) {
      throw new Error("A sessão foi alterada. Atualize a página.");
    }
    db.run(comando, parametros);
  });
}
