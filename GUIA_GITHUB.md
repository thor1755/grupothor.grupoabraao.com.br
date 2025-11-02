# 🚀 Guia Passo a Passo: Publicar Projeto no GitHub

Este guia irá te ajudar a publicar seu projeto no GitHub do zero.

---

## 📋 Pré-requisitos

### Passo 1: Verificar/Instalar Git

1. **Verificar se o Git está instalado:**
   - Abra o PowerShell ou CMD
   - Digite: `git --version`
   - Se aparecer uma versão (ex: `git version 2.x.x`), o Git está instalado ✅
   - Se aparecer erro, continue com o próximo passo

2. **Instalar o Git (se necessário):**
   - Acesse: https://git-scm.com/download/win
   - Baixe e instale o Git para Windows
   - Durante a instalação, aceite as opções padrão
   - Após instalar, reinicie o terminal/PowerShell

3. **Configurar o Git (IMPORTANTE):**
   ```bash
   git config --global user.name "Seu Nome"
   git config --global user.email "seu.email@exemplo.com"
   ```
   > **Nota:** Use o mesmo email da sua conta GitHub (ou que vai usar no GitHub)

---

## 🔐 Passo 2: Criar Conta no GitHub (se não tiver)

1. Acesse: https://github.com
2. Clique em **"Sign up"**
3. Preencha os dados e crie sua conta
4. Verifique seu email se solicitado

---

## 📦 Passo 3: Preparar o Projeto Localmente

### 3.1. Abrir o terminal no diretório do projeto

No PowerShell, navegue até a pasta do projeto:
```powershell
cd "C:\Backup\OneDrive\Área de Trabalho\grupothor.grupoabraao.com.br"
```

### 3.2. Inicializar o repositório Git

```bash
git init
```

### 3.3. Verificar o .gitignore

O projeto já tem um `.gitignore` que ignora:
- `node_modules/`
- `dist/`
- Arquivos de log
- Arquivos do editor

Isso é importante para não enviar arquivos desnecessários.

### 3.4. Adicionar todos os arquivos

```bash
git add .
```

> **Explicação:** Este comando adiciona todos os arquivos do projeto ao "staging area" do Git (exceto os que estão no .gitignore)

### 3.5. Fazer o primeiro commit

```bash
git commit -m "Initial commit: Projeto GrupoThor"
```

> **Explicação:** Este comando salva um "snapshot" dos arquivos com uma mensagem descritiva.

---

## 🌐 Passo 4: Criar Repositório no GitHub

### 4.1. Acessar o GitHub

1. Faça login no GitHub: https://github.com/login
2. Clique no ícone **"+"** no canto superior direito
3. Selecione **"New repository"**

### 4.2. Configurar o repositório

1. **Repository name:** `grupothor-site` (ou outro nome de sua preferência)
2. **Description:** (Opcional) Descreva seu projeto
3. **Visibility:**
   - ⚪ **Public** - Qualquer um pode ver
   - ⚫ **Private** - Apenas você pode ver (recomendado para projetos privados)
4. **IMPORTANTE:** NÃO marque "Initialize this repository with a README"
5. Clique em **"Create repository"**

---

## 🔗 Passo 5: Conectar o Projeto Local ao GitHub

Após criar o repositório, o GitHub mostrará instruções. Execute estes comandos no seu terminal:

### 5.1. Adicionar o remote (substitua SEU_USUARIO pelo seu username do GitHub)

```bash
git remote add origin https://github.com/SEU_USUARIO/grupothor-site.git
```

> **Exemplo:** Se seu username é `joaosilva`, seria:
> ```bash
> git remote add origin https://github.com/joaosilva/grupothor-site.git
> ```

### 5.2. Renomear a branch principal (se necessário)

```bash
git branch -M main
```

### 5.3. Enviar o código para o GitHub

```bash
git push -u origin main
```

> **Nota:** Se solicitado login:
> - O GitHub pode pedir suas credenciais
> - Use seu **username** e um **Personal Access Token** (não sua senha)
> - Veja o Passo 6 abaixo para criar um token

---

## 🔑 Passo 6: Criar Personal Access Token (se solicitado)

Se o GitHub pedir autenticação:

1. Acesse: https://github.com/settings/tokens
2. Clique em **"Generate new token"** > **"Generate new token (classic)"**
3. **Note:** Dê um nome (ex: "Meu Projeto Local")
4. **Expiration:** Escolha a duração (90 dias, 1 ano, etc.)
5. **Scopes:** Marque pelo menos **`repo`** (para acesso completo aos repositórios)
6. Clique em **"Generate token"**
7. **COPIE O TOKEN IMEDIATAMENTE** (você não verá novamente)
8. Use este token como senha quando o Git solicitar

---

## ✅ Passo 7: Verificar

1. Acesse seu repositório no GitHub
2. Você deve ver todos os arquivos do projeto
3. Parabéns! Seu projeto está no GitHub! 🎉

---

## 📝 Comandos Úteis para o Futuro

### Ver o status dos arquivos modificados:
```bash
git status
```

### Adicionar arquivos modificados:
```bash
git add .
```

### Fazer commit de alterações:
```bash
git commit -m "Descrição das alterações"
```

### Enviar alterações para o GitHub:
```bash
git push
```

### Baixar alterações do GitHub:
```bash
git pull
```

---

## ❓ Problemas Comuns

### Erro: "fatal: not a git repository"
- **Solução:** Certifique-se de estar na pasta do projeto e execute `git init`

### Erro: "fatal: remote origin already exists"
- **Solução:** Execute:
  ```bash
  git remote remove origin
  git remote add origin https://github.com/SEU_USUARIO/grupothor-site.git
  ```

### Erro: "failed to push"
- **Solução:** Verifique se você está usando o token correto ou se tem permissão no repositório

### Arquivos grandes ou lentidão
- Certifique-se de que o `.gitignore` está funcionando (arquivos em `node_modules/` e `dist/` não devem ser enviados)

---

## 🎯 Próximos Passos

1. Adicionar uma descrição no README.md
2. Adicionar uma licença (se desejar)
3. Configurar GitHub Pages (se quiser hospedar o site)
4. Criar branches para features diferentes

---

**Dúvidas?** Consulte a documentação oficial: https://docs.github.com

