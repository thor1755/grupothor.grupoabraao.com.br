# Script para facilitar o upload do projeto para o GitHub
# Execute este script após seguir o Guia_GITHUB.md

Write-Host "🚀 Script de Upload para GitHub" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Verificar se o Git está instalado
Write-Host "1. Verificando instalação do Git..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "   ✅ Git encontrado: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Git não encontrado!" -ForegroundColor Red
    Write-Host "   Por favor, instale o Git: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

# Verificar se está em um repositório Git
Write-Host ""
Write-Host "2. Verificando repositório Git..." -ForegroundColor Yellow
if (Test-Path ".git") {
    Write-Host "   ✅ Repositório Git já inicializado" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  Repositório Git não encontrado. Inicializando..." -ForegroundColor Yellow
    git init
    Write-Host "   ✅ Repositório inicializado" -ForegroundColor Green
}

# Verificar configuração do Git
Write-Host ""
Write-Host "3. Verificando configuração do Git..." -ForegroundColor Yellow
$gitUser = git config user.name
$gitEmail = git config user.email

if ($gitUser -and $gitEmail) {
    Write-Host "   ✅ Configurado: $gitUser <$gitEmail>" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  Git não está configurado!" -ForegroundColor Red
    Write-Host "   Configure com:" -ForegroundColor Yellow
    Write-Host "   git config --global user.name 'Seu Nome'" -ForegroundColor Cyan
    Write-Host "   git config --global user.email 'seu.email@exemplo.com'" -ForegroundColor Cyan
    exit 1
}

# Verificar status dos arquivos
Write-Host ""
Write-Host "4. Verificando status dos arquivos..." -ForegroundColor Yellow
git status --short

# Perguntar se deseja adicionar todos os arquivos
Write-Host ""
$addFiles = Read-Host "Deseja adicionar todos os arquivos ao Git? (S/N)"
if ($addFiles -eq "S" -or $addFiles -eq "s") {
    git add .
    Write-Host "   ✅ Arquivos adicionados" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  Pulando adição de arquivos" -ForegroundColor Yellow
}

# Verificar se há commits
Write-Host ""
Write-Host "5. Verificando commits..." -ForegroundColor Yellow
$hasCommits = git log --oneline -n 1 2>$null
if ($hasCommits) {
    Write-Host "   ✅ Há commits no repositório" -ForegroundColor Green
    Write-Host "   Último commit: $hasCommits" -ForegroundColor Cyan
} else {
    Write-Host "   ⚠️  Nenhum commit encontrado" -ForegroundColor Yellow
    $makeCommit = Read-Host "Deseja fazer o primeiro commit? (S/N)"
    if ($makeCommit -eq "S" -or $makeCommit -eq "s") {
        $commitMessage = Read-Host "Digite a mensagem do commit (ou pressione Enter para usar padrão)"
        if (-not $commitMessage) {
            $commitMessage = "Initial commit: Projeto GrupoThor"
        }
        git commit -m $commitMessage
        Write-Host "   ✅ Commit criado" -ForegroundColor Green
    }
}

# Verificar remote
Write-Host ""
Write-Host "6. Verificando conexão com GitHub..." -ForegroundColor Yellow
$remote = git remote get-url origin 2>$null
if ($remote) {
    Write-Host "   ✅ Remote configurado: $remote" -ForegroundColor Green
    
    $push = Read-Host "Deseja fazer push para o GitHub? (S/N)"
    if ($push -eq "S" -or $push -eq "s") {
        Write-Host "   Enviando para o GitHub..." -ForegroundColor Yellow
        git push -u origin main
        Write-Host "   ✅ Push concluído!" -ForegroundColor Green
    }
} else {
    Write-Host "   ⚠️  Remote não configurado" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "   Para configurar, execute:" -ForegroundColor Cyan
    Write-Host "   git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git" -ForegroundColor White
    Write-Host ""
    Write-Host "   Ou siga o GUIA_GITHUB.md para instruções completas" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "✅ Processo concluído!" -ForegroundColor Green
Write-Host ""
Write-Host "📖 Consulte o GUIA_GITHUB.md para mais detalhes" -ForegroundColor Cyan

