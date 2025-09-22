# Calculadora IMC - React + Vite

Uma aplicação web para calcular o Índice de Massa Corporal (IMC) desenvolvida com React e Vite.

## Funcionalidades

- ✅ Cálculo de IMC baseado em altura e peso
- ✅ Validação de formulários
- ✅ Tabela de classificação do IMC com destaque
- ✅ Interface responsiva
- ✅ Integração com API externa (com fallback local)
- ✅ Loading states e tratamento de erros

## Tecnologias

- **React 18** - Biblioteca para construção da interface
- **Vite** - Ferramenta de build rápida
- **CSS3** - Estilização responsiva
- **JavaScript ES6+** - Lógica da aplicação

## Como executar

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd basics
```

2. Instale as dependências
```bash
npm install
```

3. Execute o servidor de desenvolvimento
```bash
npm run dev
```

4. Acesse no navegador
```
http://localhost:3000
```

## Scripts disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria o build de produção
- `npm run preview` - Visualiza o build de produção
- `npm run lint` - Executa o linter

## Estrutura do projeto

```
src/
├── components/
│   ├── IMCForm.jsx      # Componente do formulário
│   └── IMCResult.jsx    # Componente dos resultados
├── services/
│   └── imcService.js    # Serviços e lógica de negócio
├── App.jsx              # Componente principal
├── main.jsx             # Ponto de entrada
└── index.css            # Estilos globais
```

## API

A aplicação tenta se conectar com uma API em `http://localhost:3000/imc/calculate`. Se a API não estiver disponível, o cálculo é feito localmente.

### Endpoint esperado:

```
POST /imc/calculate
Content-Type: application/json

{
  "height": 1.75,
  "weight": 70
}
```

### Resposta esperada:

```json
{
  "imc": 22.86,
  "imcDescription": "Peso normal"
}
```

## Migração do projeto original

Este projeto foi migrado de uma aplicação vanilla HTML/CSS/JS para React + Vite, mantendo:

- Todas as funcionalidades originais
- Layout e estilos responsivos
- Lógica de negócio (classes Pessoa e Nutricionista)
- Integração com API externa
- Comportamento da interface

## Contribuição

1. Fork o projeto
2. Crie sua feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request