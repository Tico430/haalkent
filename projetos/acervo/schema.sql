CREATE TABLE IF NOT EXISTS livros (
    id INTEGER PRIMARY KEY,
    titulo TEXT NOT NULL CHECK(length(trim(titulo)) > 0),
    autor TEXT NOT NULL CHECK(length(trim(autor)) > 0)
);

CREATE TABLE IF NOT EXISTS emprestimos (
    id INTEGER PRIMARY KEY,
    livro_id INTEGER NOT NULL REFERENCES livros(id),
    leitor TEXT NOT NULL,
    inicio TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    devolucao TEXT
);

CREATE UNIQUE INDEX IF NOT EXISTS um_emprestimo_ativo
    ON emprestimos(livro_id) WHERE devolucao IS NULL;
