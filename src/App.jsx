import { useEffect, useState } from "react";

// Tira os acentos para a busca funcionar com "sao" ou "São"
function semAcento(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export default function EstadosIBGE() {
  const [estados, setEstados] = useState([]);
  const [busca, setBusca] = useState("");

  const [estadoSelecionado, setEstadoSelecionado] = useState(null);
  const [municipios, setMunicipios] = useState([]);
  const [buscaMunicipio, setBuscaMunicipio] = useState("");

  // Busca os estados só uma vez, quando o componente aparece na tela ([])
  useEffect(() => {
    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome")
      .then((res) => res.json())
      .then((data) => setEstados(data))
      .catch((error) => console.error("Erro ao buscar estados:", error));
  }, []);

  // Busca os municípios sempre que outro estado é clicado ([estadoSelecionado])
  useEffect(() => {
    if (!estadoSelecionado) return;

    let cancelado = false;
    setMunicipios([]);
    setBuscaMunicipio("");

    fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estadoSelecionado.id}/municipios?orderBy=nome`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelado) setMunicipios(data);
      })
      .catch((error) => console.error("Erro ao buscar municípios:", error));

    // Limpeza: se clicar em outro estado antes de terminar, ignora a resposta antiga
    return () => {
      cancelado = true;
    };
  }, [estadoSelecionado]);

  // Filtra os estados pelo nome ou pela sigla
  const estadosFiltrados = estados.filter(
    (estado) =>
      semAcento(estado.nome).includes(semAcento(busca)) ||
      semAcento(estado.sigla).includes(semAcento(busca))
  );

  // Filtra os municípios pelo nome
  const municipiosFiltrados = municipios.filter((municipio) =>
    semAcento(municipio.nome).includes(semAcento(buscaMunicipio))
  );

  return (
    <>
      <h1>Estados Brasileiros</h1>
      <p>Lista carregada da API de Localidades do IBGE. Clique em um estado para ver os municípios ao lado.</p>

      <div className="colunas">
        {/* Coluna da esquerda: estados */}
        <section className="estados">
          <h2>Estados</h2>

          <input
            type="text"
            placeholder="Buscar estado..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />

          <ul>
            {estadosFiltrados.map((estado) => (
              <li
                key={estado.id}
                className={estadoSelecionado?.id === estado.id ? "selecionado" : ""}
                onClick={() => setEstadoSelecionado(estado)}
              >
                {estado.nome} ({estado.sigla})
              </li>
            ))}
          </ul>

          {estados.length > 0 && estadosFiltrados.length === 0 && <p>Nenhum estado encontrado.</p>}
        </section>

        {/* Coluna da direita: municípios do estado clicado (sempre visível) */}
        <section className="municipios">
          <h2>
            {estadoSelecionado ? `Municípios de ${estadoSelecionado.nome}` : "Municípios"}
            {municipios.length > 0 && ` (${municipios.length})`}
          </h2>

          <input
            type="text"
            placeholder="Buscar município..."
            value={buscaMunicipio}
            onChange={(e) => setBuscaMunicipio(e.target.value)}
            disabled={!estadoSelecionado}
          />

          {!estadoSelecionado && <p>Clique em um estado para ver os municípios.</p>}
          {estadoSelecionado && municipios.length === 0 && <p>Carregando...</p>}

          <ul>
            {municipiosFiltrados.map((municipio) => (
              <li key={municipio.id}>{municipio.nome}</li>
            ))}
          </ul>

          {municipios.length > 0 && municipiosFiltrados.length === 0 && <p>Nenhum município encontrado.</p>}
        </section>
      </div>
    </>
  );
}
