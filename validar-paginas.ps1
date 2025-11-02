# 🔍 SCRIPT DE VALIDAÇÃO DE PÁGINAS ESPECÍFICAS POR BAIRRO (PowerShell)
# Este script verifica se todas as páginas específicas estão configuradas corretamente

Write-Host "🔍 VALIDANDO PÁGINAS ESPECÍFICAS POR BAIRRO..." -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan

# Função para verificar se arquivo existe
function Test-FileExists {
    param($FilePath)
    if (Test-Path $FilePath) {
        Write-Host "✅ $FilePath" -ForegroundColor Green
        return $true
    } else {
        Write-Host "❌ $FilePath" -ForegroundColor Red
        return $false
    }
}

# Função para verificar se string existe no arquivo
function Test-StringInFile {
    param($FilePath, $SearchString)
    if (Test-Path $FilePath) {
        $content = Get-Content $FilePath -Raw
        if ($content -match [regex]::Escape($SearchString)) {
            Write-Host "✅ $SearchString encontrado em $FilePath" -ForegroundColor Green
            return $true
        } else {
            Write-Host "❌ $SearchString NÃO encontrado em $FilePath" -ForegroundColor Red
            return $false
        }
    } else {
        Write-Host "❌ Arquivo $FilePath não encontrado" -ForegroundColor Red
        return $false
    }
}

Write-Host ""
Write-Host "📁 VERIFICANDO ARQUIVOS DE PÁGINAS..." -ForegroundColor Yellow
Write-Host "=====================================" -ForegroundColor Yellow

# Verificar páginas de pedreiro
Write-Host ""
Write-Host "🏗️ PÁGINAS DE PEDREIRO:" -ForegroundColor Yellow
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroCentro.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroPonteImaruim.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroGuardaEmbau.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroCaminhoNovo.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroBarraImaruim.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroPachecos.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroEnseada.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroPagani.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroPedraBranca.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroPraiaFora.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroPontal.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroBelaVista.tsx"
Test-FileExists "src/pages/pedreiro-em-palhoca/PedreiroPinheira.tsx"

Write-Host ""
Write-Host "🔧 VERIFICANDO CONFIGURAÇÕES NO APP.TSX..." -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Yellow

# Verificar imports de pedreiro
Write-Host ""
Write-Host "📥 IMPORTS DE PEDREIRO:" -ForegroundColor Yellow
Test-StringInFile "src/App.tsx" "import PedreiroCentro from"
Test-StringInFile "src/App.tsx" "import PedreiroPonteImaruim from"
Test-StringInFile "src/App.tsx" "import PedreiroGuardaEmbau from"
Test-StringInFile "src/App.tsx" "import PedreiroCaminhoNovo from"
Test-StringInFile "src/App.tsx" "import PedreiroBarraImaruim from"
Test-StringInFile "src/App.tsx" "import PedreiroPachecos from"
Test-StringInFile "src/App.tsx" "import PedreiroEnseada from"
Test-StringInFile "src/App.tsx" "import PedreiroPagani from"
Test-StringInFile "src/App.tsx" "import PedreiroPedraBranca from"
Test-StringInFile "src/App.tsx" "import PedreiroPraiaFora from"
Test-StringInFile "src/App.tsx" "import PedreiroPontal from"
Test-StringInFile "src/App.tsx" "import PedreiroBelaVista from"
Test-StringInFile "src/App.tsx" "import PedreiroPinheira from"

Write-Host ""
Write-Host "🛣️ ROTAS DE PEDREIRO:" -ForegroundColor Yellow
Test-StringInFile "src/App.tsx" 'path="/pedreiro-no-centro-de-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-na-ponte-do-imaruim-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-na-guarda-do-embau-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-no-caminho-novo-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-na-barra-do-imaruim-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-no-pachecos-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-na-enseada-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-no-pagani-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-na-pedra-branca-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-na-praia-de-fora-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-no-pontal-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-na-bela-vista-palhoca"'
Test-StringInFile "src/App.tsx" 'path="/pedreiro-na-pinheira-palhoca"'

Write-Host ""
Write-Host "🗺️ VERIFICANDO SITEMAP.XML..." -ForegroundColor Yellow
Write-Host "=============================" -ForegroundColor Yellow

# Verificar URLs no sitemap
Write-Host ""
Write-Host "🌐 URLs DE PEDREIRO NO SITEMAP:" -ForegroundColor Yellow
Test-StringInFile "public/sitemap.xml" "pedreiro-no-centro-de-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-na-ponte-do-imaruim-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-na-guarda-do-embau-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-no-caminho-novo-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-na-barra-do-imaruim-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-no-pachecos-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-na-enseada-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-no-pagani-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-na-pedra-branca-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-na-praia-de-fora-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-no-pontal-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-na-bela-vista-palhoca"
Test-StringInFile "public/sitemap.xml" "pedreiro-na-pinheira-palhoca"

Write-Host ""
Write-Host "📱 VERIFICANDO WHATSAPP FLOAT..." -ForegroundColor Yellow
Write-Host "===============================" -ForegroundColor Yellow

# Verificar mensagens específicas no WhatsApp
Write-Host ""
Write-Host "💬 MENSAGENS DE PEDREIRO NO WHATSAPP:" -ForegroundColor Yellow
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro no Centro de"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro na Ponte do Imaruim"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro na Guarda do Embaú"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro no Caminho Novo"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro na Barra do Imaruim"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro no Pachecos"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro na Enseada"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro no Pagani"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro na Pedra Branca"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro na Praia de Fora"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro no Pontal"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro na Bela Vista"
Test-StringInFile "src/components/WhatsAppFloat.tsx" "pedreiro na Pinheira"

Write-Host ""
Write-Host "🔗 VERIFICANDO FOOTER PEDREIRO..." -ForegroundColor Yellow
Write-Host "=================================" -ForegroundColor Yellow

# Verificar links no footer
Write-Host ""
Write-Host "🔗 LINKS NO FOOTER PEDREIRO:" -ForegroundColor Yellow
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-no-centro-de-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-na-ponte-do-imaruim-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-na-guarda-do-embau-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-no-caminho-novo-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-na-barra-do-imaruim-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-no-pachecos-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-na-enseada-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-no-pagani-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-na-pedra-branca-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-na-praia-de-fora-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-no-pontal-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-na-bela-vista-palhoca`""
Test-StringInFile "src/components/FooterPedreiro.tsx" "href=`"/pedreiro-na-pinheira-palhoca`""

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "✅ VALIDAÇÃO CONCLUÍDA!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 RESUMO:" -ForegroundColor Yellow
Write-Host "- Verifique os itens marcados com ❌ acima" -ForegroundColor Yellow
Write-Host "- Todos os itens devem estar marcados com ✅" -ForegroundColor Yellow
Write-Host "- Se houver ❌, siga o checklist em REGRAS_PAGINAS_ESPECIFICAS.md" -ForegroundColor Yellow
Write-Host ""
Write-Host "🚀 Para testar as páginas:" -ForegroundColor Yellow
Write-Host "1. Inicie o servidor: npm run dev" -ForegroundColor Yellow
Write-Host "2. Acesse: http://localhost:8080/pedreiro-na-enseada-palhoca" -ForegroundColor Yellow
Write-Host "3. Verifique se mostra conteúdo específico da Enseada" -ForegroundColor Yellow
Write-Host ""
