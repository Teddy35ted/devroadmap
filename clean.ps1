#!/usr/bin/env pwsh

# SmartTraject - Script de Nettoyage
# Supprime tous les node_modules et fichiers de build

Write-Host "🧹 SmartTraject - Nettoyage" -ForegroundColor Cyan
Write-Host "============================" -ForegroundColor Cyan
Write-Host ""

Write-Host "⚠️  Ce script va supprimer:" -ForegroundColor Yellow
Write-Host "   - Tous les dossiers node_modules" -ForegroundColor Yellow
Write-Host "   - Tous les package-lock.json" -ForegroundColor Yellow
Write-Host "   - Les dossiers de build (.next, dist)" -ForegroundColor Yellow
Write-Host ""

$confirmation = Read-Host "Voulez-vous continuer? (O/N)"
if ($confirmation -ne 'O' -and $confirmation -ne 'o') {
    Write-Host "Annulé." -ForegroundColor Yellow
    exit 0
}

Write-Host ""

# Nettoyage racine
Write-Host "🗑️  Nettoyage du dossier racine..." -ForegroundColor Cyan
if (Test-Path "node_modules") {
    Remove-Item -Path "node_modules" -Recurse -Force
    Write-Host "✅ node_modules supprimé" -ForegroundColor Green
}
if (Test-Path "package-lock.json") {
    Remove-Item -Path "package-lock.json" -Force
    Write-Host "✅ package-lock.json supprimé" -ForegroundColor Green
}

# Nettoyage Frontend
Write-Host "🗑️  Nettoyage du Frontend..." -ForegroundColor Cyan
if (Test-Path "frontend\node_modules") {
    Remove-Item -Path "frontend\node_modules" -Recurse -Force
    Write-Host "✅ frontend/node_modules supprimé" -ForegroundColor Green
}
if (Test-Path "frontend\package-lock.json") {
    Remove-Item -Path "frontend\package-lock.json" -Force
    Write-Host "✅ frontend/package-lock.json supprimé" -ForegroundColor Green
}
if (Test-Path "frontend\.next") {
    Remove-Item -Path "frontend\.next" -Recurse -Force
    Write-Host "✅ frontend/.next supprimé" -ForegroundColor Green
}

# Nettoyage Backend
Write-Host "🗑️  Nettoyage du Backend..." -ForegroundColor Cyan
if (Test-Path "backend\node_modules") {
    Remove-Item -Path "backend\node_modules" -Recurse -Force
    Write-Host "✅ backend/node_modules supprimé" -ForegroundColor Green
}
if (Test-Path "backend\package-lock.json") {
    Remove-Item -Path "backend\package-lock.json" -Force
    Write-Host "✅ backend/package-lock.json supprimé" -ForegroundColor Green
}
if (Test-Path "backend\dist") {
    Remove-Item -Path "backend\dist" -Recurse -Force
    Write-Host "✅ backend/dist supprimé" -ForegroundColor Green
}

# Nettoyage du cache npm
Write-Host "🗑️  Nettoyage du cache npm..." -ForegroundColor Cyan
npm cache clean --force
Write-Host "✅ Cache npm nettoyé" -ForegroundColor Green

Write-Host ""
Write-Host "✨ Nettoyage terminé!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Pour réinstaller les dépendances:" -ForegroundColor Cyan
Write-Host "   .\install.ps1" -ForegroundColor White
Write-Host ""
