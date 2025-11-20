Write-Host "PWD: $(Get-Location)"
if (-not (Test-Path .git)) {
  Write-Host "Initializing git repo..."
  git init
  git config user.name $env:USERNAME
  git config user.email "$($env:USERNAME)@users.noreply.local"
} else {
  Write-Host ".git exists"
}

Write-Host "Adding files..."
git add -A

Write-Host "Committing..."
$commitResult = git commit -m "Initial commit" 2>&1
Write-Host $commitResult

if ($LASTEXITCODE -eq 0) { Write-Host "Commit succeeded" } else { Write-Host "Commit failed or nothing to commit" }
