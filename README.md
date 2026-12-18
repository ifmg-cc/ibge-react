# Estados Brasileiros - React

Lista os estados brasileiros usando a API de Localidades do IBGE, agora em React. Projeto da disciplina **Desenvolvimento de Aplicações Web Front-End** (IFMG).

## Tecnologias

- React + Vite
- Hooks `useState` e `useEffect`
- Fetch API
- [API de Localidades do IBGE](https://servicodados.ibge.gov.br/api/docs/localidades)

## Como funciona

- `useState([])` guarda a lista de estados (começa vazia)
- `useEffect(..., [])` faz o `fetch` só uma vez, quando o componente é montado, e salva o resultado com `setEstados`
- No JSX, `estados.map()` cria um `<li>` para cada estado, usando o `id` como `key`

## Como executar

```bash
npm install
npm run dev
```
