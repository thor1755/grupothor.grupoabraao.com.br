# Script para corrigir todos os arquivos de telhados
$files = Get-ChildItem -Path "src\pages\telhados-em-palhoca" -Filter "*.tsx"

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    
    # Fix the common error: missing semicolon in import line
    if ($content -match "import SEO from '@/components/SEO`r`nimport JSONLD from '@/components/JSONLD';';'") {
        $content = $content -replace "import SEO from '@/components/SEO`r`nimport JSONLD from '@/components/JSONLD';';'", "import SEO from '@/components/SEO';`r`nimport JSONLD from '@/components/JSONLD';"
        $content = $content -replace "import SEO from '@/components/SEO`nimport JSONLD from '@/components/JSONLD';';'", "import SEO from '@/components/SEO';`nimport JSONLD from '@/components/JSONLD';"
    }
    
    # Fix standalone missing semicolon
    $content = $content -replace "import SEO from '@/components/SEO\s*import JSONLD from '@/components/JSONLD';';'", "import SEO from '@/components/SEO';`nimport JSONLD from '@/components/JSONLD';"
    
    Set-Content -Path $file.FullName -Value $content -NoNewline
    Write-Host "Fixed $($file.Name)" -ForegroundColor Green
}

Write-Host "Done!" -ForegroundColor Cyan
