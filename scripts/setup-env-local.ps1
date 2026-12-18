# Cole a connection string do Supabase (Production) quando pedido.
# Supabase: Project Settings -> Database -> Connection string -> URI

$path = Join-Path $PSScriptRoot ".." ".env.local"
$path = [System.IO.Path]::GetFullPath($path)

if (Test-Path $path) {
  Write-Host ".env.local ja existe em: $path"
  $overwrite = Read-Host "Substituir DATABASE_URL? (s/N)"
  if ($overwrite -ne "s") { exit 0 }
}

Write-Host ""
Write-Host "Cole a DATABASE_URL do banco de PRODUCAO (Supabase ou Vercel) e pressione Enter:"
$db = Read-Host

if ([string]::IsNullOrWhiteSpace($db)) {
  Write-Error "DATABASE_URL vazia."
  exit 1
}

@"
DATABASE_URL="$db"
"@ | Set-Content -Path $path -Encoding utf8

Write-Host ""
Write-Host "Arquivo salvo: $path"
Write-Host "Proximo passo: npm run db:setup-pops"
Write-Host ""