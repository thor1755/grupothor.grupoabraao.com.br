# Script para corrigir importação faltando semicolon
$files = Get-ChildItem -Path "src\pages\telhados-em-palhoca" -Filter "*.tsx"

foreach ($file in $files) {
    $lines = Get-Content $file.FullName
    
    for ($i = 0; $i -lt $lines.Count; $i++) {
        if ($lines[$i] -match "import SEO from '@/components/SEO$") {
            # Adicionar semicolon na linha SEO
            $lines[$i] = "import SEO from '@/components/SEO';"
            
            # Verificar se a próxima linha tem problema
            if ($i + 1 -lt $lines.Count -and $lines[$i + 1] -match "import JSONLD from '@/components/JSONLD';';'$") {
                $lines[$i + 1] = "import JSONLD from '@/components/JSONLD';"
            }
            
            Write-Host "Fixed $($file.Name) - line $($i + 1)" -ForegroundColor Green
            break
        }
    }
    
    Set-Content -Path $file.FullName -Value $lines
}

Write-Host "Done!" -ForegroundColor Cyan
