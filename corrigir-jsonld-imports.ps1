# Corrigir todos os arquivos de telhados removendo semicolons duplicados
$files = Get-ChildItem -Path "src\pages\telhados-em-palhoca" -Filter "*.tsx"

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    
    # Remover semicolons duplicados na linha de importação JSONLD
    $content = $content -replace "import JSONLD from '@/components/JSONLD';';'", "import JSONLD from '@/components/JSONLD';"
    $content = $content -replace "import JSONLD from '@/components/JSONLD';''", "import JSONLD from '@/components/JSONLD';"
    $content = $content -replace "import JSONLD from '@/components/JSONLD';';", "import JSONLD from '@/components/JSONLD';"
    
    # Fix indentation
    $content = $content -replace "^\s*import JSONLD from '@/components/JSONLD';$", "import JSONLD from '@/components/JSONLD';"
    
    Set-Content -Path $file.FullName -Value $content -NoNewline
    Write-Host "Fixed $($file.Name)" -ForegroundColor Green
}

Write-Host "Done!" -ForegroundColor Cyan
