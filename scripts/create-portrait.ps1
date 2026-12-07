Add-Type -AssemblyName System.Drawing

$ErrorActionPreference = 'Stop'

$width = 720
$height = 900

$publicDir = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\public'))
if (-not (Test-Path $publicDir)) {
    New-Item -ItemType Directory -Path $publicDir | Out-Null
}

$outFile = Join-Path $publicDir 'portrait-placeholder.jpg'

$bmp = [System.Drawing.Bitmap]::new($width, $height)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

$rect = [System.Drawing.Rectangle]::new(0, 0, $width, $height)
$c1 = [System.Drawing.Color]::FromArgb(11, 31, 42)
$c2 = [System.Drawing.Color]::FromArgb(18, 74, 85)
$bgBrush = [System.Drawing.Drawing2D.LinearGradientBrush]::new($rect, $c1, $c2, [single]45)
$g.FillRectangle($bgBrush, $rect)

$pen1 = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(90, 79, 209, 197), 2)
$pen2 = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(80, 56, 189, 248), 2)
$g.DrawEllipse($pen1, 170, 170, 380, 380)
$g.DrawEllipse($pen2, 210, 210, 300, 300)

$sf = [System.Drawing.StringFormat]::new()
$sf.Alignment = [System.Drawing.StringAlignment]::Center

$drFont = [System.Drawing.Font]::new('Georgia', [single]120, [System.Drawing.FontStyle]::Bold)
$light = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(230, 246, 244))
$drRect = [System.Drawing.RectangleF]::new(0, 250, $width, 200)
$g.DrawString('DR', $drFont, $light, $drRect, $sf)

$subFont = [System.Drawing.Font]::new('Arial', [single]22, [System.Drawing.FontStyle]::Regular)
$accent = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(159, 230, 221))
$subRect = [System.Drawing.RectangleF]::new(0, 460, $width, 60)
$g.DrawString('WATER & ENVIRONMENT', $subFont, $accent, $subRect, $sf)

$nameFont = [System.Drawing.Font]::new('Arial', [single]26, [System.Drawing.FontStyle]::Regular)
$nameBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(207, 238, 234))
$nameRect = [System.Drawing.RectangleF]::new(0, 790, $width, 50)
$g.DrawString('DR. DANIEL REDDY THOTA', $nameFont, $nameBrush, $nameRect, $sf)

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = [System.Drawing.Imaging.EncoderParameters]::new(1)
$encParams.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new([System.Drawing.Imaging.Encoder]::Quality, [long]90)

$bmp.Save($outFile, $codec, $encParams)

$g.Dispose()
$bmp.Dispose()
$bgBrush.Dispose()
$pen1.Dispose()
$pen2.Dispose()
$drFont.Dispose()
$subFont.Dispose()
$nameFont.Dispose()
$light.Dispose()
$accent.Dispose()
$nameBrush.Dispose()

Write-Host "Created $outFile" -ForegroundColor Green
