$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$env:GEMINI_API_KEY = $null

$siteRoot = $PSScriptRoot
$listener = New-Object System.Net.HttpListener
$portValue = [Environment]::GetEnvironmentVariable("VEYRA_PORT", "Process")
$port = 8765
if (-not [string]::IsNullOrWhiteSpace($portValue)) {
  $parsedPort = 0
  if (-not [int]::TryParse($portValue, [ref]$parsedPort) -or $parsedPort -lt 1024 -or $parsedPort -gt 65535) {
    throw "VEYRA_PORT must be a port number between 1024 and 65535."
  }
  $port = $parsedPort
}
$listener.Prefixes.Add("http://127.0.0.1:$port/")
$newsCache = $null
$newsCacheTime = [DateTime]::MinValue
$staticFiles = @(
  "index.html",
  "checklist.html",
  "insights.html",
  "practice.html",
  "actions.html",
  "news.html",
  "assistant.html",
  "styles.css",
  "i18n.js",
  "app.js"
)

function Send-Response {
  param(
    [System.Net.HttpListenerResponse]$Response,
    [int]$StatusCode,
    [string]$ContentType,
    [string]$Body
  )

  $bytes = [Text.Encoding]::UTF8.GetBytes($Body)
  $Response.StatusCode = $StatusCode
  $Response.ContentType = $ContentType
  $Response.ContentEncoding = [Text.Encoding]::UTF8
  $Response.Headers["Cache-Control"] = "no-store"
  $Response.Headers["X-Content-Type-Options"] = "nosniff"
  $Response.Headers["X-Frame-Options"] = "DENY"
  $Response.Headers["Referrer-Policy"] = "no-referrer"
  $Response.Headers["Cross-Origin-Opener-Policy"] = "same-origin"
  $Response.Headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
  $Response.Headers["Cross-Origin-Resource-Policy"] = "same-origin"
  $Response.Headers["Content-Security-Policy"] = "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'"
  $Response.ContentLength64 = $bytes.Length
  $Response.OutputStream.Write($bytes, 0, $bytes.Length)
  $Response.Close()
}

function Send-Json {
  param(
    [System.Net.HttpListenerResponse]$Response,
    [int]$StatusCode,
    [hashtable]$Data
  )

  $json = ConvertTo-Json -InputObject $Data -Depth 10 -Compress
  Send-Response -Response $Response -StatusCode $StatusCode -ContentType "application/json; charset=utf-8" -Body $json
}

function Convert-CisaVulnerability {
  param([Parameter(Mandatory = $true)][object]$Vulnerability)

  $ransomwareUse = if ($Vulnerability.knownRansomwareCampaignUse -eq "Known") {
    "Known"
  } else {
    "Unknown"
  }

  return [ordered]@{
    cveID = [string]$Vulnerability.cveID
    vendorProject = [string]$Vulnerability.vendorProject
    product = [string]$Vulnerability.product
    vulnerabilityName = [string]$Vulnerability.vulnerabilityName
    dateAdded = [string]$Vulnerability.dateAdded
    shortDescription = [string]$Vulnerability.shortDescription
    requiredAction = [string]$Vulnerability.requiredAction
    knownRansomwareCampaignUse = $ransomwareUse
  }
}

function Get-NewsResponse {
  if ($null -ne $script:newsCache -and ([DateTime]::UtcNow - $script:newsCacheTime).TotalMinutes -lt 15) {
    return $script:newsCache
  }

  try {
    $feed = Invoke-RestMethod -Uri "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json" -Method Get -TimeoutSec 25 -Headers @{ "Accept" = "application/json" }
    if ($null -eq $feed.vulnerabilities) {
      throw "CISA response did not contain vulnerabilities."
    }

    $items = @($feed.vulnerabilities |
      Sort-Object -Property dateAdded -Descending |
      Select-Object -First 40 |
      ForEach-Object { Convert-CisaVulnerability $_ })
    $ransomwareItems = @($feed.vulnerabilities |
      Where-Object { $_.knownRansomwareCampaignUse -eq "Known" } |
      Sort-Object -Property dateAdded -Descending |
      ForEach-Object { Convert-CisaVulnerability $_ })

    $script:newsCache = @{
      items = $items
      ransomwareItems = $ransomwareItems
      lastUpdated = [DateTime]::UtcNow.ToString("o")
      stale = $false
    }
    $script:newsCacheTime = [DateTime]::UtcNow
    return $script:newsCache
  } catch {
    if ($null -ne $script:newsCache) {
      $staleCopy = @{
        items = $script:newsCache.items
        ransomwareItems = $script:newsCache.ransomwareItems
        lastUpdated = $script:newsCache.lastUpdated
        stale = $true
      }
      return $staleCopy
    }
    throw "Не удалось получить свежие данные CISA. Проверьте подключение к интернету и попробуйте позже."
  }
}

try {
  $listener.Start()
} catch [System.Net.HttpListenerException] {
  if ($port -ne 8765 -or -not [string]::IsNullOrWhiteSpace($portValue)) {
    throw "Could not start Veyra on port $port. Set VEYRA_PORT to another available port and retry."
  }

  $listener.Close()
  $port = 8766
  $listener = New-Object System.Net.HttpListener
  $listener.Prefixes.Add("http://127.0.0.1:$port/")
  $listener.Start()
  Write-Warning "Port 8765 is already in use; Veyra switched to port 8766."
}
Write-Host "Veyra is running at http://127.0.0.1:$port/"
Write-Host "Stop the server with Ctrl+C. Chat content and API keys are not logged."

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    $path = $request.Url.AbsolutePath

    try {
      if ($request.Headers["Host"] -ine "127.0.0.1:$port") {
        Send-Json -Response $response -StatusCode 403 -Data @{ error = "Доступ разрешён только через локальный адрес Veyra." }
        continue
      }

      if ($path -eq "/api/news" -and $request.HttpMethod -eq "GET") {
        try {
          $data = Get-NewsResponse
          Send-Json -Response $response -StatusCode 200 -Data $data
        } catch {
          Send-Json -Response $response -StatusCode 502 -Data @{ error = $_.Exception.Message }
        }
        continue
      }

      if ($request.HttpMethod -ne "GET") {
        Send-Json -Response $response -StatusCode 405 -Data @{ error = "Этот метод запроса не поддерживается." }
        continue
      }

      $fileName = $path.TrimStart("/")
      if ([string]::IsNullOrWhiteSpace($fileName)) {
        $fileName = "index.html"
      }
      if ($fileName -notin $staticFiles) {
        Send-Json -Response $response -StatusCode 404 -Data @{ error = "Страница не найдена." }
        continue
      }

      $filePath = Join-Path $siteRoot $fileName
      if (-not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
        Send-Json -Response $response -StatusCode 404 -Data @{ error = "Файл страницы не найден." }
        continue
      }
      $contentType = switch ([IO.Path]::GetExtension($fileName)) {
        ".html" { "text/html; charset=utf-8" }
        ".css" { "text/css; charset=utf-8" }
        ".js" { "application/javascript; charset=utf-8" }
      }
      $content = [IO.File]::ReadAllText($filePath, [Text.Encoding]::UTF8)
      Send-Response -Response $response -StatusCode 200 -ContentType $contentType -Body $content
    } catch {
      if (-not $response.OutputStream.CanWrite) {
        continue
      }
      try {
        Send-Json -Response $response -StatusCode 500 -Data @{ error = "Внутренняя ошибка локального сервера." }
      } catch {
        $response.Abort()
      }
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}

