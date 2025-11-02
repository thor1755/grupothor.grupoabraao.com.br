#!/bin/bash

# 🔍 SCRIPT DE VALIDAÇÃO DE PÁGINAS ESPECÍFICAS POR BAIRRO
# Este script verifica se todas as páginas específicas estão configuradas corretamente

echo "🔍 VALIDANDO PÁGINAS ESPECÍFICAS POR BAIRRO..."
echo "================================================"

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Função para verificar se arquivo existe
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✅ $1${NC}"
        return 0
    else
        echo -e "${RED}❌ $1${NC}"
        return 1
    fi
}

# Função para verificar se string existe no arquivo
check_string_in_file() {
    if grep -q "$2" "$1" 2>/dev/null; then
        echo -e "${GREEN}✅ $2 encontrado em $1${NC}"
        return 0
    else
        echo -e "${RED}❌ $2 NÃO encontrado em $1${NC}"
        return 1
    fi
}

echo ""
echo "📁 VERIFICANDO ARQUIVOS DE PÁGINAS..."
echo "====================================="

# Verificar páginas de pedreiro
echo ""
echo "🏗️ PÁGINAS DE PEDREIRO:"
check_file "src/pages/pedreiro-em-palhoca/PedreiroCentro.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroPonteImaruim.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroGuardaEmbau.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroCaminhoNovo.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroBarraImaruim.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroPachecos.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroEnseada.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroPagani.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroPedraBranca.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroPraiaFora.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroPontal.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroBelaVista.tsx"
check_file "src/pages/pedreiro-em-palhoca/PedreiroPinheira.tsx"

echo ""
echo "🔧 VERIFICANDO CONFIGURAÇÕES NO APP.TSX..."
echo "=========================================="

# Verificar imports de pedreiro
echo ""
echo "📥 IMPORTS DE PEDREIRO:"
check_string_in_file "src/App.tsx" "import PedreiroCentro from"
check_string_in_file "src/App.tsx" "import PedreiroPonteImaruim from"
check_string_in_file "src/App.tsx" "import PedreiroGuardaEmbau from"
check_string_in_file "src/App.tsx" "import PedreiroCaminhoNovo from"
check_string_in_file "src/App.tsx" "import PedreiroBarraImaruim from"
check_string_in_file "src/App.tsx" "import PedreiroPachecos from"
check_string_in_file "src/App.tsx" "import PedreiroEnseada from"
check_string_in_file "src/App.tsx" "import PedreiroPagani from"
check_string_in_file "src/App.tsx" "import PedreiroPedraBranca from"
check_string_in_file "src/App.tsx" "import PedreiroPraiaFora from"
check_string_in_file "src/App.tsx" "import PedreiroPontal from"
check_string_in_file "src/App.tsx" "import PedreiroBelaVista from"
check_string_in_file "src/App.tsx" "import PedreiroPinheira from"

echo ""
echo "🛣️ ROTAS DE PEDREIRO:"
check_string_in_file "src/App.tsx" 'path="/pedreiro-no-centro-de-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-na-ponte-do-imaruim-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-na-guarda-do-embau-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-no-caminho-novo-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-na-barra-do-imaruim-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-no-pachecos-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-na-enseada-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-no-pagani-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-na-pedra-branca-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-na-praia-de-fora-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-no-pontal-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-na-bela-vista-palhoca"'
check_string_in_file "src/App.tsx" 'path="/pedreiro-na-pinheira-palhoca"'

echo ""
echo "🗺️ VERIFICANDO SITEMAP.XML..."
echo "============================="

# Verificar URLs no sitemap
echo ""
echo "🌐 URLs DE PEDREIRO NO SITEMAP:"
check_string_in_file "public/sitemap.xml" "pedreiro-no-centro-de-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-na-ponte-do-imaruim-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-na-guarda-do-embau-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-no-caminho-novo-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-na-barra-do-imaruim-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-no-pachecos-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-na-enseada-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-no-pagani-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-na-pedra-branca-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-na-praia-de-fora-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-no-pontal-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-na-bela-vista-palhoca"
check_string_in_file "public/sitemap.xml" "pedreiro-na-pinheira-palhoca"

echo ""
echo "📱 VERIFICANDO WHATSAPP FLOAT..."
echo "==============================="

# Verificar mensagens específicas no WhatsApp
echo ""
echo "💬 MENSAGENS DE PEDREIRO NO WHATSAPP:"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro no Centro de"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro na Ponte do Imaruim"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro na Guarda do Embaú"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro no Caminho Novo"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro na Barra do Imaruim"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro no Pachecos"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro na Enseada"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro no Pagani"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro na Pedra Branca"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro na Praia de Fora"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro no Pontal"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro na Bela Vista"
check_string_in_file "src/components/WhatsAppFloat.tsx" "pedreiro na Pinheira"

echo ""
echo "🔗 VERIFICANDO FOOTER PEDREIRO..."
echo "================================="

# Verificar links no footer
echo ""
echo "🔗 LINKS NO FOOTER PEDREIRO:"
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-no-centro-de-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-na-ponte-do-imaruim-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-na-guarda-do-embau-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-no-caminho-novo-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-na-barra-do-imaruim-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-no-pachecos-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-na-enseada-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-no-pagani-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-na-pedra-branca-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-na-praia-de-fora-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-no-pontal-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-na-bela-vista-palhoca"'
check_string_in_file "src/components/FooterPedreiro.tsx" 'href="/pedreiro-na-pinheira-palhoca"'

echo ""
echo "================================================"
echo -e "${GREEN}✅ VALIDAÇÃO CONCLUÍDA!${NC}"
echo "================================================"
echo ""
echo "📋 RESUMO:"
echo "- Verifique os itens marcados com ❌ acima"
echo "- Todos os itens devem estar marcados com ✅"
echo "- Se houver ❌, siga o checklist em REGRAS_PAGINAS_ESPECIFICAS.md"
echo ""
echo "🚀 Para testar as páginas:"
echo "1. Inicie o servidor: npm run dev"
echo "2. Acesse: http://localhost:8080/pedreiro-na-enseada-palhoca"
echo "3. Verifique se mostra conteúdo específico da Enseada"
echo ""
