# Corrigir TODAS as páginas que têm o problema do import sem semicolon
$directories = @(
    "src\pages\encanador-em-palhoca",
    "src\pages\eletricista-em-palhoca",
    "src\pages\pedreiro-em-palhoca",
    "src\pages\marido-de-aluguel-em-palhoca",
    "src\pages\pintor-em-palhoca",
    "src\pages\telhados-em-palhoca"
)

foreach ($directory in $directories) {
    $files = Get-ChildItem -Path $directory -Filter "*.tsx"
    
    foreach ($file in $files) {
        $lines = Get-Content $file.FullName
        
        for ($i = 0; $i -lt $lines.Count; $i++) {
            # Se a linha termina com "import SEO from '@/components/SEO" sem semicolon
            if ($lines[$i] -match "^import SEO from '@/components/SEO$" -or $lines[$i] -match "import SEO from '@/components/SEO`r`n") {
                # Adicionar semicolon
                $lines[$i] = "import SEO from '@/components/SEO';"
                
                # Verificar e corrigir a próxima linha se necessário
                if ($i + 1 -lt $lines.Count) {
                    if ($lines[$i + 1] -match "^import JSONLD from '@/components/JSONLD';") {
                        # OK, já está correto
                    }
                }
                
                Set-Content -Path $file.FullName -Value $lines
                Write-Host "Fixed $($file.Name) - line $($i + 1)" -ForegroundColor Green
                break
            }
        }
    }
}

Write-Host "Done!" -ForegroundColor Cyan
