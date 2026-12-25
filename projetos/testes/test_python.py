import io
import json
import tempfile
import threading
import unittest
from concurrent.futures import ThreadPoolExecutor
from http.client import HTTPConnection
from pathlib import Path

from projetos.acervo.api import servidor
from projetos.confere.confere import verificar
from projetos.iguais.iguais import duplicados
from projetos.repor.repor import analisar, relatorio


class PastaTemporaria(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.raiz = Path(temp.name)


class TestAcervo(PastaTemporaria):
    def setUp(self):
        super().setUp()
        self.api = servidor(self.raiz / "teste.db", 0)
        self.addCleanup(self.api.server_close)
        self.addCleanup(self.api.shutdown)
        thread = threading.Thread(target=self.api.serve_forever, args=(0.03,), daemon=True)
        thread.start()

    def pedir(self, rota, dados=None):
        http = HTTPConnection("127.0.0.1", self.api.server_port, timeout=5)
        try:
            if dados is None:
                http.request("GET", rota)
            else:
                http.request("POST", rota, json.dumps(dados), {"Content-Type": "application/json"})
            resposta = http.getresponse()
            return resposta.status, json.loads(resposta.read())
        finally:
            http.close()

    def cadastrar(self):
        status, item = self.pedir("/livros", {"titulo": "Histórias d'água", "autor": "Lia"})
        self.assertEqual(status, 201)
        return "/livros/" + str(item["id"])

    def test_ciclo(self):
        livro = self.cadastrar()
        self.assertEqual(self.pedir(livro+"/emprestar", {"leitor": "Jo"})[0], 201)
        self.assertEqual(self.pedir("/livros")[1][0]["leitor"], "Jo")
        self.assertEqual(self.pedir(livro+"/devolver", {})[0], 200)
        self.assertEqual(self.pedir(livro+"/devolver", {})[0], 409)
        self.assertIsNone(self.pedir("/livros")[1][0]["leitor"])
        self.assertIsNotNone(self.pedir(livro+"/historico")[1][0]["devolucao"])

    def test_duas_retiradas_simultaneas(self):
        livro = self.cadastrar()
        def retirar(nome):
            return self.pedir(livro+"/emprestar", {"leitor": nome})[0]
        with ThreadPoolExecutor(max_workers=2) as pool:
            self.assertEqual(sorted(pool.map(retirar, ["Ana", "Bia"])), [201, 409])
        self.assertEqual(len(self.pedir(livro+"/historico")[1]), 1)

    def test_entrada_invalida(self):
        self.assertEqual(self.pedir("/livros", {"titulo":" "})[0], 400)
        self.assertEqual(self.pedir("/livros/9/devolver", {})[0], 404)
        self.assertEqual(self.pedir("/livros")[1], [])


class TestUtilitarios(PastaTemporaria):
    def test_iguais(self):
        (self.raiz / "sub").mkdir()
        for nome, conteudo in [("a","abc"),("b","abz"),("sub/c","abc"),("d",""),("e","")]:
            (self.raiz / nome).write_text(conteudo, encoding="utf-8")
        grupos, erros = duplicados(self.raiz)
        self.assertEqual(erros, [])
        self.assertEqual(grupos, [(3, [Path("a"), Path("sub/c")])])

    def test_confere(self):
        (self.raiz/"index.html").write_text(
            '<a href="outra.html?t=1#ok">OK</a><a href="https://example.org/">Externo</a>'
            '<img src="ausente.png"><a href="#erro">Falha</a>', encoding="utf-8")
        (self.raiz/"outra.html").write_text('<p id="ok"></p><p id="ok"></p>', encoding="utf-8")
        n, problemas = verificar(self.raiz)
        self.assertEqual((n, len(problemas)), (2, 3))
        for texto in ["arquivo ausente", "âncora ausente", "id duplicado"]:
            self.assertIn(texto, " ".join(problemas))

    def test_repor(self):
        faltas, erros = analisar(io.StringIO("Componente;Unidades;Mínimo\n<LED>;1;5\nX;3;3\nY;-1;5\n"))
        self.assertEqual(faltas, [("<LED>", 4)])
        self.assertEqual(erros, [4])
        self.assertIn("&lt;LED&gt;", relatorio(faltas, erros))

    def test_exemplo(self):
        arquivo = Path(__file__).resolve().parents[1] / "repor" / "exemplo.csv"
        with arquivo.open(encoding="utf-8", newline="") as entrada:
            faltas, erros = analisar(entrada)
        self.assertEqual([n for _, n in faltas], [5, 2, 1])
        self.assertEqual(erros, [])
