# Padrão de Commits

Este projeto utiliza o padrão Conventional Commits para manter o histórico organizado e facilitar a rastreabilidade das mudanças.

## Estrutura

<tipo>(escopo): descrição

Exemplos:

feat(auth): implement login page

fix(audit): correct score calculation

docs(readme): update installation guide

refactor(shared): simplify button component

---

## Tipos permitidos

### feat

Nova funcionalidade.

Exemplo:

feat(audit): create audit form

---

### fix

Correção de bug.

Exemplo:

fix(report): resolve chart rendering issue

---

### refactor

Refatoração sem alterar comportamento.

Exemplo:

refactor(shared): extract card component

---

### style

Alterações visuais ou de formatação.

Exemplo:

style(button): improve spacing

---

### docs

Documentação.

Exemplo:

docs(readme): add project setup instructions

---

### test

Criação ou atualização de testes.

Exemplo:

test(audit): add validation tests

---

### chore

Tarefas de manutenção.

Exemplo:

chore(deps): update dependencies

---

### build

Alterações de build ou configuração.

Exemplo:

build(vite): configure path aliases

---

### ci

Alterações de CI/CD.

Exemplo:

ci(github): add workflow for lint

---

## Escopos sugeridos

auth

audit

report

dashboard

shared

design-system

router

api

config

docs

build

---

## Exemplos utilizados no projeto

feat(audit): create audit request form

feat(report): implement radar chart

fix(auth): resolve token persistence

refactor(shared): extract modal component

docs(readme): add contribution guide

build(config): configure ts path aliases
