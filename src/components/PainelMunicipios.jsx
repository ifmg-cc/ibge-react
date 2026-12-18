import { useEffect, useState } from "react";
import { buscarMunicipios, normalizar } from "../api.js";
import painel from "./Painel.module.css";
import styles from "./PainelMunicipios.module.css";

export default function PainelMunicipios({ estado }) {
  const [municipios, setMunicipios] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(false);
  const [busca, setBusca] = useState("");

  // Efeito com dependência: roda de novo sempre que o estado escolhido muda
  useEffect(() => {
    if (!estado) return;

    const controle = new AbortController();
    setCarregando(true);
    setErro(false);
    setMunicipios([]);
    setBusca("");

    buscarMunicipios(estado.id, controle.signal)
      .then((dados) => {
        setMunicipios(dados);
        setCarregando(false);
      })
      .catch((error) => {
        if (error.name === "AbortError") return; // trocou de estado antes de terminar
        console.error("Erro ao buscar municípios:", error);
        setErro(true);
        setCarregando(false);
      });

    // Limpeza: cancela a requisição anterior ao trocar de estado
    return () => controle.abort();
  }, [estado]);

  const termo = normalizar(busca.trim());
  const filtrados = municipios.filter((municipio) => normalizar(municipio.nome).includes(termo));
  const prontos = estado && !carregando && !erro;

  return (
    <section className={painel.painel}>
      <div className={painel.cabecalho}>
        <h2>{estado ? `Municípios de ${estado.nome}` : "Municípios"}</h2>
        {prontos && <span className={painel.selo}>{municipios.length}</span>}
      </div>

      <div className={painel.filtros}>
        <input
          type="search"
          className={painel.campo}
          placeholder="Buscar município"
          aria-label="Buscar município"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          disabled={!prontos}
        />
      </div>

      {!estado && <p className={painel.status}>Escolha um estado para ver os municípios.</p>}
      {estado && carregando && <p className={painel.status}>Carregando municípios...</p>}
      {erro && <p className={painel.erro}>Não foi possível carregar os municípios. Tente novamente.</p>}
      {prontos && filtrados.length === 0 && <p className={painel.status}>Nenhum município encontrado.</p>}

      {prontos && filtrados.length > 0 && (
        <ul className={styles.lista}>
          {filtrados.map((municipio) => (
            <li key={municipio.id}>{municipio.nome}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
