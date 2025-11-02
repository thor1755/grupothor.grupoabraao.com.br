# Corrigir todos os arquivos de páginas removendo semicolons duplicados
$directories = @(
    "src\pages\encanador-em-palhoca",
    "src\pages\eletricista-em-palhoca",
    "src\pages\pedreiro-em-palhoca",
    "src\pages\marido-de-aluguel-em-palhoca",
    "src\pages\pintor-em-palhoca"
)

foreach ($directory in $directories) {
    $files = Get-ChildItem -Path $directory -Filter "*.tsx"
    
    foreach ($file in $files) {
        $content = Get-Content $file.FullName -Raw
        
        # Remover semicolons duplicados na linha de importação JSONLD
        $content = $content -replace "import JSONLD from '@/components/JSONLD';';'", "import JSONLD from '@/components/JSONLD';"
        $content = $content -replace "import JSONLD from '@/components/JSONLD';''", "import JSONLD from '@/components/JSONLD';"
        $content = $content -replace "import JSONLD from '@/components/JSONLD';';", "import JSONLD from '@/components/JSONLD';"
        
        Set-Content -Path $file.FullName -Value $content -NoNewline
        Write-Host "Fixed $($file.Name)" -ForegroundColor Green
    }
}

Write-Host "Done!" -ForegroundColor Cyan
