import { useEffect, useState } from "react";
import { buscarEstados } from "./api.js";
import ListaEstados from "./components/ListaEstados.jsx";
import PainelMunicipios from "./components/PainelMunicipios.jsx";
import styles from "./App.module.css";

export default function App() {
  const [estados, setEstados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [estadoSelecionado, setEstadoSelecionado] = useState(null);

  // A busca de dados é um efeito colateral: roda uma vez, na montagem ([])
  useEffect(() => {
    const controle = new AbortController();

    buscarEstados(controle.signal)
      .then((dados) => {
        setEstados(dados);
        setCarregando(false);
      })
      .catch((error) => {
        if (error.name === "AbortError") return; // cancelado pela limpeza
        console.error("Erro ao buscar estados:", error);
        setErro(true);
        setCarregando(false);
      });

    // Limpeza: cancela a requisição se o componente for desmontado
    return () => controle.abort();
  }, []);

  return (
    <>
      <header className={styles.topo}>
        <h1>Estados e Municípios do Brasil</h1>
        <p>
          Dados em tempo real da{" "}
          <a href="https://servicodados.ibge.gov.br/api/docs/localidades" target="_blank" rel="noopener noreferrer">
            API de Localidades do IBGE
          </a>
          .
        </p>
      </header>

      <main className={styles.conteudo}>
        <ListaEstados
          estados={estados}
          carregando={carregando}
          erro={erro}
          idSelecionado={estadoSelecionado?.id}
          onSelecionar={setEstadoSelecionado}
        />
        <PainelMunicipios estado={estadoSelecionado} />
      </main>

      <footer className={styles.rodape}>React · useEffect · Fetch API · CSS Modules</footer>
    </>
  );
}
