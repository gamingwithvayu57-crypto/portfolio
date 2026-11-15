Add-Type -AssemblyName System.Drawing

$width = 1000
$height = 750
$bmp = New-Object System.Drawing.Bitmap($width, $height)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# Background
$bgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(250, 249, 246))
$g.FillRectangle($bgBrush, 0, 0, $width, $height)

# Retro border
$borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(15, 23, 42), 6)
$g.DrawRectangle($borderPen, 16, 16, $width - 32, $height - 32)
$innerPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(200, 205, 215), 2)
$g.DrawRectangle($innerPen, 26, 26, $width - 52, $height - 52)

# Grid dots in background
$dotBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(220, 224, 230))
for ($x = 40; $x -lt $width - 40; $x += 32) {
    for ($y = 40; $y -lt $height - 40; $y += 32) {
        $g.FillEllipse($dotBrush, $x, $y, 3, 3)
    }
}

# Eyebrow Pill
$tagBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(250, 204, 21))
$tagBorder = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(15, 23, 42), 3)
$g.FillRectangle($tagBg, 60, 60, 320, 36)
$g.DrawRectangle($tagBorder, 60, 60, 320, 36)

$fontEyebrow = New-Object System.Drawing.Font("Arial", 11, [System.Drawing.FontStyle]::Bold)
$darkBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(15, 23, 42))
$g.DrawString("UX BEHAVIOUR STUDY  LEVEL 02", $fontEyebrow, $darkBrush, 75, 70)

# Big Title
$fontTitle = New-Object System.Drawing.Font("Arial Black", 52, [System.Drawing.FontStyle]::Bold)
$g.DrawString("BEHAVIOUR", $fontTitle, $darkBrush, 55, 120)
$g.DrawString("DECODE", $fontTitle, $darkBrush, 55, 205)

# Snooze pill badge
$pillBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(250, 204, 21))
$shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(15, 23, 42))
# Shadow
$g.FillRectangle($shadowBrush, 435, 225, 420, 64)
# Pill
$g.FillRectangle($pillBg, 430, 220, 420, 64)
$g.DrawRectangle($tagBorder, 430, 220, 420, 64)

$fontPill = New-Object System.Drawing.Font("Arial Black", 24, [System.Drawing.FontStyle]::Bold)
$g.DrawString("WHY DO WE SNOOZE?", $fontPill, $darkBrush, 448, 233)

# Center Alarm Clock Box
$clockCardShadow = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(15, 23, 42))
$g.FillRectangle($clockCardShadow, 68, 338, 864, 264)

$clockCardBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$g.FillRectangle($clockCardBg, 60, 330, 864, 264)
$g.DrawRectangle($tagBorder, 60, 330, 864, 264)

# Clock Display Sub-box
$clockScreenBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(245, 247, 250))
$g.FillRectangle($clockScreenBg, 100, 370, 380, 180)
$g.DrawRectangle($tagBorder, 100, 370, 380, 180)

# Digital time
$fontTime = New-Object System.Drawing.Font("Arial Black", 68, [System.Drawing.FontStyle]::Bold)
$purpleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(124, 58, 237))
$g.DrawString("06:00", $fontTime, $purpleBrush, 130, 395)

$fontTimeSub = New-Object System.Drawing.Font("Arial", 11, [System.Drawing.FontStyle]::Bold)
$mutedBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(100, 116, 139))
$g.DrawString("SCHEDULED WAKE-UP TIME", $fontTimeSub, $mutedBrush, 175, 515)

# Snooze Action Button on the Right
$snoozeShadow = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(15, 23, 42))
$g.FillRectangle($snoozeShadow, 540, 395, 340, 85)
$snoozeBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(124, 58, 237))
$g.FillRectangle($snoozeBg, 532, 387, 340, 85)
$g.DrawRectangle($tagBorder, 532, 387, 340, 85)

$fontBtn = New-Object System.Drawing.Font("Arial Black", 28, [System.Drawing.FontStyle]::Bold)
$whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$g.DrawString("SNOOZE", $fontBtn, $whiteBrush, 585, 404)

# Cycle indicator tags
$fontTag = New-Object System.Drawing.Font("Arial", 11, [System.Drawing.FontStyle]::Bold)
$g.DrawString("01 ALARM RINGS  ->  02 SNOOZE TAPPED  ->  03 REST  ->  04 REPEATS", $fontTag, $darkBrush, 100, 565)

# Footer credits
$fontFooter = New-Object System.Drawing.Font("Arial", 12, [System.Drawing.FontStyle]::Bold)
$g.DrawString("AUTHORS: Shivam Singh  *  Rishi Upadhyay  *  Vanshika Pandey", $fontFooter, $darkBrush, 60, 630)
$fontUni = New-Object System.Drawing.Font("Arial", 11, [System.Drawing.FontStyle]::Regular)
$g.DrawString("Graphic Era Deemed to be University  |  behaviour-decode.vercel.app", $fontUni, $mutedBrush, 60, 660)

# Save
$bmp.Save("public\img\cover-behaviour-decode.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bmp.Dispose()
Write-Output "Cover generated successfully at public/img/cover-behaviour-decode.png"
