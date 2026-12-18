// Web service: API de Localidades do IBGE
// https://servicodados.ibge.gov.br/api/docs/localidades
const API = "https://servicodados.ibge.gov.br/api/v1/localidades";

// signal: permite cancelar a requisição (AbortController) na limpeza do useEffect
function buscar(url, signal) {
  return fetch(url, { signal }).then((response) => {
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  });
}

export function buscarEstados(signal) {
  return buscar(`${API}/estados?orderBy=nome`, signal);
}

export function buscarMunicipios(idEstado, signal) {
  return buscar(`${API}/estados/${idEstado}/municipios?orderBy=nome`, signal);
}

// Compara textos sem diferenciar maiúsculas e acentos ("sao" encontra "São")
export function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
