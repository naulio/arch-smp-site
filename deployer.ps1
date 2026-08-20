<#
    ============================================================
     PUBLICATION DU SITE SUR GITHUB
    ============================================================

     Prepare le depot, te connecte a GitHub si besoin, cree le
     depot distant et pousse le code. Vercel prend le relais
     ensuite : voir DEPLOIEMENT.md.

     Lancement :
       powershell -NoProfile -ExecutionPolicy Bypass -File deployer.ps1

     Le compte et le nom du depot sont demandes, avec des valeurs
     par defaut. Rien n'est ecrit sur GitHub sans confirmation.
#>

[CmdletBinding()]
param(
    [string]$Compte = 'thearchmc',
    [string]$Depot  = 'arch-smp-site',
    [ValidateSet('public', 'private')]
    [string]$Visibilite = 'public'
)

$ErrorActionPreference = 'Stop'
$racine = $PSScriptRoot

function Titre ($m) { Write-Host ''; Write-Host "==> $m" -ForegroundColor Cyan }
function Ok    ($m) { Write-Host "    $m" -ForegroundColor Green }
function Note  ($m) { Write-Host "    $m" -ForegroundColor Gray }
function Alerte($m) { Write-Host "    $m" -ForegroundColor Yellow }
function Stop2 ($m) {
    Write-Host ''
    Write-Host "  ERREUR : $m" -ForegroundColor Red
    Write-Host ''
    exit 1
}

# ------------------------------------------------------------------
#  PowerShell 5.1 : rediriger la sortie d'erreur d'un .exe transforme
#  chaque ligne en NativeCommandError, fatal sous 'Stop'. git et gh
#  ecrivent sur stderr en fonctionnement normal. On relache donc la
#  preference autour de chaque appel et on ne juge que sur le code.
# ------------------------------------------------------------------
function Invoke-Outil {
    param(
        [Parameter(Mandatory)][string]$Exe,
        [Parameter(ValueFromRemainingArguments)][string[]]$Arguments,
        [switch]$Muet
    )
    $ancien = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try {
        if ($Muet) { & $Exe @Arguments 2>&1 | Out-Null } else { & $Exe @Arguments | Out-Host }
        return $LASTEXITCODE
    } finally { $ErrorActionPreference = $ancien }
}

Write-Host ''
Write-Host '  ============================================' -ForegroundColor Yellow
Write-Host '   A-R-C-H  -  publication du site' -ForegroundColor Yellow
Write-Host '  ============================================' -ForegroundColor Yellow

# ================================================== 1. outils
Titre 'Verification des outils'

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Stop2 "git est introuvable. Installe-le : https://git-scm.com/download/win"
}
Ok "git $(git --version | ForEach-Object { ($_ -split ' ')[2] })"

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    $std = Join-Path $env:ProgramFiles 'GitHub CLI'
    if (Test-Path -LiteralPath (Join-Path $std 'gh.exe')) {
        $env:Path += ";$std"
        Note 'gh ajoute au PATH de cette session'
    } else {
        Alerte "gh (GitHub CLI) est introuvable."
        $rep = Read-Host '    L installer maintenant avec winget ? (o/N)'
        if ($rep -match '^[oOyY]') {
            Invoke-Outil winget install --id GitHub.cli --silent `
                --accept-package-agreements --accept-source-agreements | Out-Null
            $std = Join-Path $env:ProgramFiles 'GitHub CLI'
            if (Test-Path -LiteralPath (Join-Path $std 'gh.exe')) { $env:Path += ";$std" }
        }
        if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
            Stop2 "gh reste introuvable. Installe-le puis relance : winget install GitHub.cli"
        }
    }
}
Ok "gh $((gh --version | Select-Object -First 1) -replace 'gh version ', '')"

# ================================================== 2. connexion
Titre 'Connexion a GitHub'

$connecte = (Invoke-Outil gh auth status -Muet) -eq 0
if (-not $connecte) {
    Alerte "Tu n'es pas connecte a GitHub."
    Note   "La connexion se fait dans le navigateur, avec un code a coller."
    Note   "Choisis : GitHub.com  >  HTTPS  >  Yes  >  Login with a web browser"
    Write-Host ''
    $rep = Read-Host '    Lancer la connexion maintenant ? (O/n)'
    if ($rep -match '^[nN]') { Stop2 "Connexion annulee. Lance 'gh auth login' quand tu veux." }

    # Interactif volontairement : c'est a toi de saisir tes identifiants.
    & gh auth login
    if ((Invoke-Outil gh auth status -Muet) -ne 0) {
        Stop2 "La connexion a echoue."
    }
}
$utilisateur = (& gh api user --jq '.login' 2>$null)
Ok "connecte en tant que $utilisateur"

# ================================================== 3. destination
Titre 'Destination'

Write-Host ''
$saisi = Read-Host "    Compte ou organisation [$Compte]"
if ($saisi) { $Compte = $saisi.Trim() }
$saisi = Read-Host "    Nom du depot [$Depot]"
if ($saisi) { $Depot = $saisi.Trim() }

$cible = "$Compte/$Depot"
Note "Le depot sera : https://github.com/$cible  ($Visibilite)"

# Le compte existe-t-il ? Mieux vaut le savoir avant de pousser.
if ($Compte -ne $utilisateur) {
    if ((Invoke-Outil gh api "users/$Compte" -Muet) -ne 0) {
        Alerte "Le compte ou l'organisation '$Compte' est introuvable sur GitHub."
        Note   "Cree-le d'abord sur github.com, ou utilise ton compte '$utilisateur'."
        $rep = Read-Host "    Utiliser '$utilisateur' a la place ? (O/n)"
        if ($rep -match '^[nN]') { Stop2 "Publication annulee." }
        $Compte = $utilisateur
        $cible = "$Compte/$Depot"
    }
}

Write-Host ''
$rep = Read-Host "    Publier vers $cible ? (O/n)"
if ($rep -match '^[nN]') { Stop2 'Publication annulee.' }

# ================================================== 4. depot local
Titre 'Depot local'

Push-Location $racine
try {
    if (-not (Test-Path -LiteralPath (Join-Path $racine '.git'))) {
        Invoke-Outil git init -Muet | Out-Null
        Invoke-Outil git branch -M main -Muet | Out-Null
        Ok 'depot git initialise'
    } else {
        Ok 'depot git deja present'
    }

    # Identite : sans elle, git refuse de committer.
    $nom = (& git config user.name) 2>$null
    if (-not $nom) {
        Note "Aucune identite git configuree pour ce depot."
        $n = Read-Host "    Ton nom [$utilisateur]"
        if (-not $n) { $n = $utilisateur }
        $courriel = Read-Host '    Ton adresse e-mail GitHub'
        if (-not $courriel) { $courriel = "$utilisateur@users.noreply.github.com" }
        Invoke-Outil git config user.name  $n -Muet | Out-Null
        Invoke-Outil git config user.email $courriel -Muet | Out-Null
        Ok "identite : $n <$courriel>"
    }

    Invoke-Outil git add -A -Muet | Out-Null

    # git diff --cached --quiet renvoie 1 s'il y a quelque chose a valider.
    $aValider = (Invoke-Outil git diff --cached --quiet -Muet) -ne 0
    if ($aValider) {
        $msg = Read-Host '    Message de commit [Site officiel A-R-C-H]'
        if (-not $msg) { $msg = 'Site officiel A-R-C-H' }
        Invoke-Outil git commit -m $msg -Muet | Out-Null
        Ok 'modifications validees'
    } else {
        Ok 'rien de nouveau a valider'
    }

    # ============================================== 5. depot distant
    Titre "Depot distant $cible"

    if ((Invoke-Outil gh repo view $cible -Muet) -eq 0) {
        Ok 'existe deja'
    } else {
        Note 'inexistant, creation'
        if ((Invoke-Outil gh repo create $cible "--$Visibilite" `
                --description 'Site officiel de la SMP A-R-C-H') -ne 0) {
            Stop2 "Impossible de creer $cible. Verifie que tu as les droits sur '$Compte'."
        }
        Ok 'depot cree'
        Start-Sleep -Seconds 2
    }

    $urlDistant = "https://github.com/$cible.git"
    $existant = (& git remote get-url origin) 2>$null
    if ($existant) {
        if ($existant -ne $urlDistant) {
            Invoke-Outil git remote set-url origin $urlDistant -Muet | Out-Null
            Ok "origin repointe vers $cible"
        }
    } else {
        Invoke-Outil git remote add origin $urlDistant -Muet | Out-Null
        Ok 'origin ajoute'
    }

    # ============================================== 6. envoi
    Titre 'Envoi'
    if ((Invoke-Outil git push -u origin main) -ne 0) {
        Stop2 "L'envoi a echoue. Si le depot contient deja des commits, recupere-les d'abord : git pull --rebase origin main"
    }
    Ok 'code envoye'

} finally { Pop-Location }

# ================================================== 7. suite
Write-Host ''
Write-Host '  ================================================================' -ForegroundColor Yellow
Write-Host '   Le code est sur GitHub.' -ForegroundColor Yellow
Write-Host ''
Write-Host "     https://github.com/$cible"
Write-Host ''
Write-Host '   Etape suivante : Vercel. La marche a suivre complete est dans'
Write-Host '   le fichier DEPLOIEMENT.md, a la racine du projet.'
Write-Host ''
Write-Host '   En resume :'
Write-Host '     1. vercel.com  >  Add New  >  Project'
Write-Host "     2. Importer $cible"
Write-Host '     3. Framework : Astro (detecte tout seul)'
Write-Host '     4. Deploy'
Write-Host '  ================================================================' -ForegroundColor Yellow
Write-Host ''
