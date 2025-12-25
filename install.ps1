#!/usr/bin/env pwsh

# SmartTraject - Script d'Installation et de Correction
# Ce script installe toutes les dépendances et vérifie l'installation

Write-Host "🚀 SmartTraject - Installation et Vérification" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier Node.js
Write-Host "📋 Vérification de Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Node.js n'est pas installé. Veuillez installer Node.js >= 18.0.0" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green

# Vérifier npm
Write-Host "📋 Vérification de npm..." -ForegroundColor Yellow
$npmVersion = npm --version
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ npm n'est pas installé." -ForegroundColor Red
    exit 1
}
Write-Host "✅ npm version: $npmVersion" -ForegroundColor Green
Write-Host ""

# Installation des dépendances racine
Write-Host "📦 Installation des dépendances racine..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Échec de l'installation des dépendances racine" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Dépendances racine installées" -ForegroundColor Green
Write-Host ""

# Installation Frontend
Write-Host "📦 Installation du Frontend..." -ForegroundColor Cyan
Set-Location frontend
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Échec de l'installation des dépendances frontend" -ForegroundColor Red
    Set-Location ..
    exit 1
}
Set-Location ..
Write-Host "✅ Frontend installé" -ForegroundColor Green
Write-Host ""

# Installation Backend
Write-Host "📦 Installation du Backend..." -ForegroundColor Cyan
Set-Location backend
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Échec de l'installation des dépendances backend" -ForegroundColor Red
    Set-Location ..
    exit 1
}
Set-Location ..
Write-Host "✅ Backend installé" -ForegroundColor Green
Write-Host ""

# Vérification des fichiers .env
Write-Host "🔍 Vérification de la configuration..." -ForegroundColor Cyan

$frontendEnvExists = Test-Path "frontend\.env.local"
if (-not $frontendEnvExists) {
    Write-Host "⚠️  Fichier frontend/.env.local non trouvé" -ForegroundColor Yellow
    Write-Host "   Copiez frontend/.env.example vers frontend/.env.local et configurez-le" -ForegroundColor Yellow
}

$backendEnvExists = Test-Path "backend\.env"
if (-not $backendEnvExists) {
    Write-Host "⚠️  Fichier backend/.env non trouvé" -ForegroundColor Yellow
    Write-Host "   Copiez backend/.env.example vers backend/.env et configurez-le" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "✨ Installation terminée avec succès!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Prochaines étapes:" -ForegroundColor Cyan
Write-Host "   1. Configurez les fichiers .env (voir GETTING_STARTED.md)" -ForegroundColor White
Write-Host "   2. Lancez le projet avec: npm run dev" -ForegroundColor White
Write-Host "   3. Frontend sera accessible sur: http://localhost:3000" -ForegroundColor White
Write-Host "   4. Backend API sera accessible sur: http://localhost:5000" -ForegroundColor White
Write-Host ""
Write-Host "📚 Documentation disponible:" -ForegroundColor Cyan
Write-Host "   - README.md - Vue d'ensemble" -ForegroundColor White
Write-Host "   - GETTING_STARTED.md - Guide de démarrage" -ForegroundColor White
Write-Host "   - CORRECTIONS.md - Guide de correction des erreurs" -ForegroundColor White
Write-Host "   - PROJECT_STRUCTURE.md - Structure détaillée" -ForegroundColor White
Write-Host ""
