# Script PowerShell para Criação Automatizada de Páginas de Serviços
# Uso: .\criar-servico.ps1 -NomeServico "pintor" -NomeCompleto "Pintor" -PastaImagens "pintor"

param(
    [Parameter(Mandatory=$true)]
    [string]$NomeServico,
    
    [Parameter(Mandatory=$true)]
    [string]$NomeCompleto,
    
    [Parameter(Mandatory=$true)]
    [string]$PastaImagens,
    
    [string]$DescricaoServico = "Serviços profissionais com qualidade garantida"
)

Write-Host "🚀 Criando serviço: $NomeCompleto" -ForegroundColor Green

# Lista de bairros padronizada
$bairros = @(
    @{nome="Centro", url="no-centro-de-palhoca"},
    @{nome="Ponte do Imaruim", url="na-ponte-do-imaruim-palhoca"},
    @{nome="Guarda do Embaú", url="na-guarda-do-embau-palhoca"},
    @{nome="Caminho Novo", url="no-caminho-novo-palhoca"},
    @{nome="Barra do Imaruim", url="na-barra-do-imaruim-palhoca"},
    @{nome="Pachecos", url="no-pachecos-palhoca"},
    @{nome="Enseada", url="na-enseada-palhoca"},
    @{nome="Pagani", url="no-pagani-palhoca"},
    @{nome="Pedra Branca", url="na-pedra-branca-palhoca"},
    @{nome="Praia de Fora", url="na-praia-de-fora-palhoca"},
    @{nome="Pontal", url="no-pontal-palhoca"},
    @{nome="Bela Vista", url="na-bela-vista-palhoca"},
    @{nome="Pinheira", url="na-pinheira-palhoca"}
)

# Criar diretório do serviço
$diretorioServico = "src/pages/$($NomeServico)-em-palhoca"
if (!(Test-Path $diretorioServico)) {
    New-Item -ItemType Directory -Path $diretorioServico -Force
    Write-Host "✅ Diretório criado: $diretorioServico" -ForegroundColor Green
}

Write-Host "`n🎯 PRÓXIMOS PASSOS MANUAIS:" -ForegroundColor Yellow
Write-Host "1. Atualizar App.tsx com imports e rotas" -ForegroundColor White
Write-Host "2. Atualizar sitemap.xml com todas as URLs" -ForegroundColor White
Write-Host "3. Atualizar WhatsAppFloat.tsx com mensagens específicas" -ForegroundColor White
Write-Host "4. Atualizar FooterHome.tsx com link do serviço" -ForegroundColor White
Write-Host "5. Personalizar serviços específicos do negócio" -ForegroundColor White
Write-Host "6. Adicionar imagens na pasta: public/imagens/$PastaImagens" -ForegroundColor White

Write-Host "`n✅ CRIAÇÃO AUTOMATIZADA CONCLUÍDA!" -ForegroundColor Green
