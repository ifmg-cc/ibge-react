# Estados Brasileiros - React

Lista e busca os estados brasileiros e os seus municípios usando a API de Localidades do IBGE, agora em React. Projeto da disciplina **Desenvolvimento de Aplicações Web Front-End** (IFMG).

## Tecnologias

- React + Vite
- Hooks `useState` e `useEffect`
- Fetch API
- [API de Localidades do IBGE](https://servicodados.ibge.gov.br/api/docs/localidades)

## Como funciona

- `useState([])` guarda a lista de estados (começa vazia)
- `useEffect(..., [])` faz o `fetch` só uma vez, quando o componente é montado, e salva o resultado com `setEstados`
- `useState("")` guarda o texto da busca (input controlado com `value` e `onChange`)
- `estados.filter()` mantém só os estados cujo nome ou sigla contém o texto digitado, sem diferenciar acentos
- No JSX, `.map()` cria um `<li>` para cada estado filtrado, usando o `id` como `key`
- Estados e municípios ficam lado a lado (Flexbox). Ao clicar num estado, `setEstadoSelecionado` muda o estado e um segundo `useEffect(..., [estadoSelecionado])` busca os municípios dele, que aparecem na coluna da direita
- A limpeza desse efeito (`return () => { cancelado = true }`) ignora a resposta antiga se outro estado for clicado antes de terminar
- Os municípios também têm um campo de busca, filtrado com `.filter()`

## Como executar

```bash
npm install
npm run dev
```
