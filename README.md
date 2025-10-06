# Formulário com Validação

Projeto simples que demonstra um formulário de cadastro com layout responsivo e validação básica de campos.

Este repositório contém um exemplo estático em HTML/CSS/JS destinado a servir como base para estudos, testes ou como componente inicial para um projeto maior.

## Tecnologias

- HTML5
- CSS3
- JavaScript (vanilla)

## Funcionalidades

- Formulário com campos pessoais, endereço e preferências.
- Validação visual dos campos (classes `valid` / `invalid` e mensagens de erro exibidas via JavaScript/CSS).
- Layout responsivo com estilos em `css/style.css`.

## Estrutura de arquivos

```
index.html
css/
  └─ style.css
js/
  └─ script.js
README.md
```

- `index.html` — marcação do formulário.
- `css/style.css` — estilos e responsividade.
- `js/script.js` — lugar para a lógica de validação e comportamento do formulário.

## Como usar

Opções rápidas para abrir e testar o formulário localmente:

- Abrir diretamente no navegador (duplo clique em `index.html` ou abrir via menu do editor).

- Ou servir via um servidor local simples (recomendado para evitar restrições de CORS se você integrar APIs):

PowerShell (Windows):

```powershell
# Inicie um servidor HTTP simples na porta 8000
python -m http.server 8000
# Em seguida abra no navegador: http://localhost:8000
```

Se você usa a extensão "Live Server" no VS Code, basta clicar em "Go Live".

## Notas sobre validação

- Os campos do formulário já possuem atributos HTML como `required` e tipos (por exemplo `type="email"` e `type="date"`).
- A lógica visual de validação (mostrando/ocultando mensagens e adicionando classes `valid`/`invalid`) deve ser implementada em `js/script.js`.
- Exemplos de validação que podem ser adicionados:
  - Nome: somente letras e espaços.
  - CPF/CEP/Telefone: validação por padrão numérico e formatos brasileiros.
  - Verificar idade mínima a partir da `birthdate` (caso necessário).

Nota: este projeto já inclui uma implementação completa de validação e formatação no arquivo `js/script.js`. Abaixo está um resumo das validações e comportamentos já presentes.

## Validações e formatações implementadas (atualmente em `js/script.js`)

- Validação em tempo real (listeners em `input`) para vários campos.
- Nome e cidade: somente letras e espaços (inclui acentuação).
- CPF: validação completa com cálculo dos dígitos verificadores, rejeita sequências idênticas e exige 11 dígitos; também há formatação automática para o padrão `000.000.000-00`.
- Telefone: aceita 10 ou 11 dígitos (com DDD), verifica DDD válido (11–99) e formata para `(DD) 00000-0000` ou `(DD) 0000-0000` automaticamente.
- CEP: validação numérica e formatação para `00000-000`.
- Número (endereço): validação para aceitar apenas números.
- E-mail: validação básica por regex.
- No envio do formulário: todos os campos obrigatórios são validados; se tudo estiver válido, mostra um alerta de sucesso (os dados não são enviados para servidor). Caso contrário, mostra alerta com instruções para corrigir.
- Ao carregar a página, campos já preenchidos são validados automaticamente.

## Como testar rapidamente

1. Abra `index.html` no navegador ou sirva o diretório localmente (ver seção anterior).
2. Preencha os campos com valores inválidos e observe as mensagens e bordas vermelhas.
3. Preencha corretamente (por exemplo, CPF com 11 dígitos válidos, telefone com DDD e 10/11 dígitos) e envie — verá um alerta de sucesso.

## Observações e próximos passos sugeridos

- Integração com ViaCEP para auto-preenchimento do endereço a partir do `CEP` ainda não está implementada — é uma melhoria de valor imediato.
- Atualmente o envio é simulado com `alert()`; você pode substituir por um `fetch` para enviar a um backend ou salvar no `localStorage`.
- Adicionar testes unitários para as funções de validação (ex.: Jest) aumentará a confiança na lógica.


## Possíveis melhorias

- Implementar validação real de CPF (algoritmo de dígitos verificadores).
- Buscar endereço por `CEP` usando a API ViaCEP e preencher `address`, `neighborhood`, `city`, `state` automaticamente.
- Salvar dados no `localStorage` ou enviar para uma API backend.
- Adicionar testes automatizados para a lógica de validação (Jest, etc.).

## Contribuição

Contribuições são bem-vindas: abra uma issue descrevendo a melhoria ou um pull request com as mudanças.

## Licença

Sinta-se livre para usar este projeto como base — inclua a licença desejada se for disponibilizar publicamente (por exemplo MIT).

---

Criado como exemplo de formulário responsivo com validação básica.