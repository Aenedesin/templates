param(
  [ValidateSet("reservas-barberia", "reservas-gimnasio", "reservas-peluqueria-canina", "all")]
  [string]$Project = "all",
  [ValidateSet("gpt-image-1", "gpt-image-1.5", "gpt-image-1-mini")]
  [string]$Model = "gpt-image-1",
  [int]$HeroTargetWidth = 1792,
  [int]$HeroTargetHeight = 1024,
  [int]$SquareSize = 1024,
  [int]$JpegQuality = 82,
  [switch]$OverwritePlaceholders
)

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

function Get-RepoRoot {
  # This script is under tools/, so repo root is parent of the script folder.
  return (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
}

function Get-Projects {
  param([string]$repoRoot, [string]$project)
  $all = @("reservas-barberia", "reservas-gimnasio", "reservas-peluqueria-canina")
  if ($project -eq "all") { return $all }
  return @($project)
}

function Get-NonEmptyLineAfter {
  param([string[]]$lines, [int]$startIndex)
  for ($i = $startIndex + 1; $i -lt $lines.Length; $i++) {
    $line = $lines[$i].Trim()
    if ($line.Length -gt 0) { return $lines[$i].Trim() }
  }
  return ""
}

function Parse-Prompts {
  param([string]$promptsPath)
  $lines = Get-Content -LiteralPath $promptsPath

  $items = New-Object System.Collections.Generic.List[object]

  # Hero
  $heroHeaderIndex = -1
  for ($i = 0; $i -lt $lines.Length; $i++) {
    if ($lines[$i] -match "^##\s+Hero\s+\(hero\.jpg\)") { $heroHeaderIndex = $i; break }
  }
  if ($heroHeaderIndex -ge 0) {
    $heroPrompt = Get-NonEmptyLineAfter -lines $lines -startIndex $heroHeaderIndex
    if ($heroPrompt) {
      $items.Add([pscustomobject]@{ File = "hero.jpg"; Kind = "hero"; Prompt = $heroPrompt })
    }
  }

  # Services block
  $servicesStart = -1
  $galleryStart = -1
  for ($i = 0; $i -lt $lines.Length; $i++) {
    if ($lines[$i] -match "^##\s+Servicios") { $servicesStart = $i }
    if ($lines[$i] -match "^##\s+Galeria") { $galleryStart = $i; break }
  }

  if ($servicesStart -ge 0) {
    $end = if ($galleryStart -ge 0) { $galleryStart } else { $lines.Length }
    $i = $servicesStart + 1
    while ($i -lt $end) {
      $line = $lines[$i]
      if ($line -match "^\s*\d+\.\s+.*\(([^)]+)\)\s*$") {
        $file = $Matches[1].Trim()
        $promptLines = New-Object System.Collections.Generic.List[string]
        $j = $i + 1
        while ($j -lt $end) {
          $next = $lines[$j]
          if ($next -match "^\s*\d+\.\s+.*\(") { break }
          if ($next -match "^##\s+") { break }
          if ($next.Trim().Length -eq 0) { $j++; break }
          $promptLines.Add($next.Trim())
          $j++
        }
        $prompt = ($promptLines -join " ").Trim()
        if ($file -and $prompt) {
          $items.Add([pscustomobject]@{ File = $file; Kind = "service"; Prompt = $prompt })
        }
        $i = $j
        continue
      }
      $i++
    }
  }

  # Gallery bullets => gallery-1..gallery-4
  if ($galleryStart -ge 0) {
    $bullets = New-Object System.Collections.Generic.List[string]
    for ($i = $galleryStart + 1; $i -lt $lines.Length; $i++) {
      $line = $lines[$i].Trim()
      if ($line -match "^##\s+") { break }
      if ($line -match "^- ") {
        $bullets.Add($line.Substring(2).Trim())
      }
    }
    for ($k = 0; $k -lt [Math]::Min(4, $bullets.Count); $k++) {
      $items.Add([pscustomobject]@{
        File = ("gallery-{0}.jpg" -f ($k + 1))
        Kind = "gallery"
        Prompt = $bullets[$k]
      })
    }
  }

  return $items
}

function Get-JpegEncoder {
  return [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" } | Select-Object -First 1
}

function Save-Jpeg {
  param(
    [System.Drawing.Image]$Image,
    [string]$Path,
    [int]$Quality
  )
  $encoder = Get-JpegEncoder
  $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$Quality)
  $Image.Save($Path, $encoder, $encParams)
}

function Resize-Image {
  param(
    [byte[]]$Bytes,
    [int]$TargetWidth,
    [int]$TargetHeight,
    [int]$Quality,
    [string]$OutPath
  )
  $ms = New-Object System.IO.MemoryStream(,$Bytes)
  $src = [System.Drawing.Image]::FromStream($ms)
  $dst = New-Object System.Drawing.Bitmap($TargetWidth, $TargetHeight)
  $g = [System.Drawing.Graphics]::FromImage($dst)
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.DrawImage($src, 0, 0, $TargetWidth, $TargetHeight)
  $g.Dispose()
  $src.Dispose()
  $ms.Dispose()

  Save-Jpeg -Image $dst -Path $OutPath -Quality $Quality
  $dst.Dispose()
}

function New-Placeholder {
  param(
    [int]$Width,
    [int]$Height,
    [string]$OutPath,
    [string]$Theme
  )

  $bmp = New-Object System.Drawing.Bitmap($Width, $Height)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias

  switch ($Theme) {
    "barberia" {
      $c1 = [System.Drawing.Color]::FromArgb(255, 30, 75, 55)
      $c2 = [System.Drawing.Color]::FromArgb(255, 248, 246, 239)
      $c3 = [System.Drawing.Color]::FromArgb(255, 233, 217, 166)
    }
    "gimnasio" {
      $c1 = [System.Drawing.Color]::FromArgb(255, 5, 7, 10)
      $c2 = [System.Drawing.Color]::FromArgb(255, 17, 24, 39)
      $c3 = [System.Drawing.Color]::FromArgb(255, 245, 158, 11)
    }
    Default {
      $c1 = [System.Drawing.Color]::FromArgb(255, 255, 247, 240)
      $c2 = [System.Drawing.Color]::FromArgb(255, 46, 125, 107)
      $c3 = [System.Drawing.Color]::FromArgb(255, 242, 193, 160)
    }
  }

  $rect = New-Object System.Drawing.Rectangle(0, 0, $Width, $Height)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, $c1, $c2, 35.0)
  $g.FillRectangle($brush, $rect)
  $brush.Dispose()

  # Soft spotlight blobs
  $blob1 = New-Object System.Drawing.Drawing2D.GraphicsPath
  $blob1.AddEllipse([int]($Width * 0.62), [int]($Height * 0.12), [int]($Width * 0.42), [int]($Height * 0.72))
  $b1 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(60, $c3))
  $g.FillPath($b1, $blob1)
  $b1.Dispose()
  $blob1.Dispose()

  $blob2 = New-Object System.Drawing.Drawing2D.GraphicsPath
  $blob2.AddEllipse([int]($Width * -0.1), [int]($Height * 0.55), [int]($Width * 0.6), [int]($Height * 0.6))
  $b2 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(45, $c3))
  $g.FillPath($b2, $blob2)
  $b2.Dispose()
  $blob2.Dispose()

  # Subtle texture (simple diagonal hatch) to feel less like a flat placeholder.
  $hatchPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(18, 0, 0, 0), 1)
  for ($x = -$Height; $x -lt $Width; $x += 18) {
    $g.DrawLine($hatchPen, $x, 0, $x + $Height, $Height)
  }
  $hatchPen.Dispose()

  # Vignette
  $vignette = New-Object System.Drawing.Drawing2D.GraphicsPath
  $vignette.AddEllipse([int](-$Width * 0.2), [int](-$Height * 0.2), [int]($Width * 1.4), [int]($Height * 1.4))
  $vgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(70, 0, 0, 0))
  $g.FillPath($vgBrush, $vignette)
  $vgBrush.Dispose()
  $vignette.Dispose()

  $g.Dispose()
  Save-Jpeg -Image $bmp -Path $OutPath -Quality $JpegQuality
  $bmp.Dispose()
}

function Write-ImagesToGenerate {
  param(
    [string]$ProjectDir,
    [object[]]$Items
  )
  $outPath = Join-Path $ProjectDir "IMAGES-TO-GENERATE.md"
  $lines = New-Object System.Collections.Generic.List[string]
  $lines.Add("# Imagenes a Generar")
  $lines.Add("")
  $lines.Add("Este proyecto usa imagenes locales en public/images/. Genera estas imagenes con los prompts exactos de public/images/PROMPTS-IMAGENES.md.")
  $lines.Add("")
  foreach ($it in $Items) {
    $size = if ($it.Kind -eq "hero") { "$HeroTargetWidth x $HeroTargetHeight" } else { "$SquareSize x $SquareSize" }
    $lines.Add("## $($it.File)")
    $lines.Add("")
    $lines.Add("- Ruta: public/images/$($it.File)")
    $lines.Add("- Tamano: $size")
    $lines.Add("- Prompt:")
    $lines.Add("")
    $lines.Add('```')
    $lines.Add($it.Prompt)
    $lines.Add('```')
    $lines.Add("")
  }
  Set-Content -LiteralPath $outPath -Value $lines -Encoding UTF8
}

function Generate-OpenAIImage {
  param(
    [string]$ApiKey,
    [string]$ModelName,
    [string]$Prompt,
    [string]$Size,
    [int]$OutputCompression
  )

  $body = @{
    model = $ModelName
    prompt = $Prompt
    size = $Size
    quality = "high"
    output_format = "jpeg"
    output_compression = $OutputCompression
    n = 1
  } | ConvertTo-Json -Depth 6

  $resp = Invoke-RestMethod `
    -Method Post `
    -Uri "https://api.openai.com/v1/images/generations" `
    -Headers @{ Authorization = "Bearer $ApiKey" } `
    -ContentType "application/json" `
    -Body $body

  $b64 = $resp.data[0].b64_json
  if (-not $b64) { throw "No se recibio b64_json en la respuesta." }
  return [Convert]::FromBase64String($b64)
}

$repoRoot = Get-RepoRoot
$projects = Get-Projects -repoRoot $repoRoot -project $Project
$apiKey = $env:OPENAI_API_KEY

foreach ($proj in $projects) {
  $projectDir = Join-Path $repoRoot $proj
  $promptsPath = Join-Path $projectDir "public/images/PROMPTS-IMAGENES.md"
  $imagesDir = Join-Path $projectDir "public/images"

  if (-not (Test-Path -LiteralPath $projectDir)) { throw "No existe $projectDir" }
  if (-not (Test-Path -LiteralPath $promptsPath)) { throw "No existe $promptsPath" }
  if (-not (Test-Path -LiteralPath $imagesDir)) { New-Item -ItemType Directory -Path $imagesDir | Out-Null }

  $items = Parse-Prompts -promptsPath $promptsPath
  Write-ImagesToGenerate -ProjectDir $projectDir -Items $items

  $theme = switch ($proj) {
    "reservas-barberia" { "barberia" }
    "reservas-gimnasio" { "gimnasio" }
    Default { "canina" }
  }

  if (-not $apiKey) {
    # Fallback: placeholders
    foreach ($it in $items) {
      $outPath = Join-Path $imagesDir $it.File
      $w = if ($it.Kind -eq "hero") { $HeroTargetWidth } else { $SquareSize }
      $h = if ($it.Kind -eq "hero") { $HeroTargetHeight } else { $SquareSize }
      if ($OverwritePlaceholders -or -not (Test-Path -LiteralPath $outPath)) {
        New-Placeholder -Width $w -Height $h -OutPath $outPath -Theme $theme
      }
    }
    continue
  }

  # Generate images via OpenAI and optimize locally.
  foreach ($it in $items) {
    $outPath = Join-Path $imagesDir $it.File
    $size = if ($it.Kind -eq "hero") { "1536x1024" } else { "1024x1024" }
    $bytes = Generate-OpenAIImage -ApiKey $apiKey -ModelName $Model -Prompt $it.Prompt -Size $size -OutputCompression 70

    $w = if ($it.Kind -eq "hero") { $HeroTargetWidth } else { $SquareSize }
    $h = if ($it.Kind -eq "hero") { $HeroTargetHeight } else { $SquareSize }
    Resize-Image -Bytes $bytes -TargetWidth $w -TargetHeight $h -Quality $JpegQuality -OutPath $outPath

    # Extra compression pass if too big
    $maxBytes = 300kb
    $fi = Get-Item -LiteralPath $outPath
    if ($fi.Length -gt $maxBytes) {
      # Re-save at slightly lower quality.
      $raw = [System.IO.File]::ReadAllBytes($outPath)
      Resize-Image -Bytes $raw -TargetWidth $w -TargetHeight $h -Quality 74 -OutPath $outPath
    }
  }
}

if (-not $apiKey) {
  Write-Host "OPENAI_API_KEY no esta definida. Se generaron placeholders JPG y se escribieron IMAGES-TO-GENERATE.md por proyecto."
  Write-Host "Para generar imagenes reales: define OPENAI_API_KEY y ejecuta:  powershell -ExecutionPolicy Bypass -File tools/generate-images.ps1"
}
