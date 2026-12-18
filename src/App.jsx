import { useEffect, useState } from "react";

export default function EstadosIBGE() {
  const [estados, setEstados] = useState([]);

  // Busca os estados só uma vez, quando o componente aparece na tela ([])
  useEffect(() => {
    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome")
      .then((res) => res.json())
      .then((data) => setEstados(data))
      .catch((error) => console.error("Erro ao buscar estados:", error));
  }, []);

  return (
    <>
      <h1>Estados Brasileiros</h1>
      <p>Lista carregada da API de Localidades do IBGE.</p>

      <ul>
        {estados.map((estado) => (
          <li key={estado.id}>
            {estado.nome} ({estado.sigla})
          </li>
        ))}
      </ul>
    </>
  );
}
