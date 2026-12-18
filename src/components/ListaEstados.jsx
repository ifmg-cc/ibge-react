import { useState } from "react";
import { normalizar } from "../api.js";
import CartaoEstado from "./CartaoEstado.jsx";
import painel from "./Painel.module.css";
import styles from "./ListaEstados.module.css";

// Recebe os estados por props e avisa o pai (onSelecionar) quando um é escolhido
export default function ListaEstados({ estados, carregando, erro, idSelecionado, onSelecionar }) {
  const [busca, setBusca] = useState("");
  const [regiao, setRegiao] = useState("");

  // Regiões únicas, montadas a partir dos próprios dados
  const regioes = [...new Set(estados.map((estado) => estado.regiao.nome))].sort();

  const termo = normalizar(busca.trim());
  const filtrados = estados.filter(
    (estado) =>
      (regiao === "" || estado.regiao.nome === regiao) &&
      (normalizar(estado.nome).includes(termo) || normalizar(estado.sigla).includes(termo))
  );

  return (
    <section className={painel.painel}>
      <div className={painel.cabecalho}>
        <h2>Estados</h2>
        {!carregando && !erro && <span className={painel.selo}>{filtrados.length}</span>}
      </div>

      <div className={painel.filtros}>
        <input
          type="search"
          className={painel.campo}
          placeholder="Buscar estado ou sigla"
          aria-label="Buscar estado"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <select
          className={painel.campo}
          aria-label="Filtrar por região"
          value={regiao}
          onChange={(e) => setRegiao(e.target.value)}
        >
          <option value="">Todas as regiões</option>
          {regioes.map((nome) => (
            <option key={nome} value={nome}>{nome}</option>
          ))}
        </select>
      </div>

      {carregando && <p className={painel.status}>Carregando estados...</p>}
      {erro && (
        <p className={painel.erro}>
          Não foi possível carregar os estados. Verifique a conexão e recarregue a página.
        </p>
      )}
      {!carregando && !erro && filtrados.length === 0 && (
        <p className={painel.status}>Nenhum estado encontrado.</p>
      )}

      <ul className={styles.grade}>
        {filtrados.map((estado) => (
          <li key={estado.id}>
            <CartaoEstado
              estado={estado}
              ativo={estado.id === idSelecionado}
              onClick={() => onSelecionar(estado)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
