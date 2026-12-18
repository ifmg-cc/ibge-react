import { useEffect, useState } from "react";

// Tira os acentos para a busca funcionar com "sao" ou "São"
function semAcento(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export default function EstadosIBGE() {
  const [estados, setEstados] = useState([]);
  const [busca, setBusca] = useState("");

  // Busca os estados só uma vez, quando o componente aparece na tela ([])
  useEffect(() => {
    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome")
      .then((res) => res.json())
      .then((data) => setEstados(data))
      .catch((error) => console.error("Erro ao buscar estados:", error));
  }, []);

  // Filtra pelo nome ou pela sigla
  const estadosFiltrados = estados.filter(
    (estado) =>
      semAcento(estado.nome).includes(semAcento(busca)) ||
      semAcento(estado.sigla).includes(semAcento(busca))
  );

  return (
    <>
      <h1>Estados Brasileiros</h1>
      <p>Lista carregada da API de Localidades do IBGE.</p>

      <input
        type="text"
        placeholder="Buscar estado..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <ul>
        {estadosFiltrados.map((estado) => (
          <li key={estado.id}>
            {estado.nome} ({estado.sigla})
          </li>
        ))}
      </ul>

      {estados.length > 0 && estadosFiltrados.length === 0 && <p>Nenhum estado encontrado.</p>}
    </>
  );
}
