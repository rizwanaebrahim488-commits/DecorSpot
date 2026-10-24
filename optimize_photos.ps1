$destDir = "c:\Users\User_PC\OneDrive\Desktop\DecorSpot\Google_Business_Photos_Ready"
if (!(Test-Path $destDir)) { 
    New-Item -ItemType Directory -Path $destDir | Out-Null 
}

Add-Type -AssemblyName System.Drawing

function Optimize-Image([string]$srcPath, [string]$outPath, [int]$maxDim) {
    if (!(Test-Path $srcPath)) { return }
    $img = [System.Drawing.Image]::FromFile($srcPath)
    $w = $img.Width
    $h = $img.Height
    
    $scale = 1.0
    if ($w -gt $maxDim -or $h -gt $maxDim) {
        if ($w -gt $h) { $scale = [double]$maxDim / [double]$w }
        else { $scale = [double]$maxDim / [double]$h }
    }
    
    $newW = [int]($w * $scale)
    $newH = [int]($h * $scale)
    
    $newImg = New-Object System.Drawing.Bitmap $newW, $newH
    $g = [System.Drawing.Graphics]::FromImage($newImg)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.DrawImage($img, 0, 0, $newW, $newH)
    
    $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]90)
    
    $newImg.Save($outPath, $codec, $encParams)
    $g.Dispose()
    $newImg.Dispose()
    $img.Dispose()
    Write-Host "Processed: $outPath"
}

Optimize-Image "c:\Users\User_PC\OneDrive\Desktop\DecorSpot\logo.jpg" "$destDir\01_Official_Logo.jpg" 1200
Optimize-Image "c:\Users\User_PC\OneDrive\Desktop\DecorSpot\studio_exterior.jpg" "$destDir\02_Studio_Storefront_Parolil_Building.jpg" 1920
Optimize-Image "c:\Users\User_PC\OneDrive\Desktop\DecorSpot\img1.JPG" "$destDir\03_Newborn_Portfolio_Quiet_Hour.jpg" 1920
Optimize-Image "c:\Users\User_PC\OneDrive\Desktop\DecorSpot\maternity_arch.jpg" "$destDir\04_Maternity_Fine_Art_Portraits.jpg" 1920
Optimize-Image "c:\Users\User_PC\OneDrive\Desktop\DecorSpot\prebirthday_toddler.jpg" "$destDir\05_PreBirthday_Theme_Celebration.jpg" 1920
Optimize-Image "c:\Users\User_PC\OneDrive\Desktop\DecorSpot\prebirthday_teddy.jpg" "$destDir\06_PreBirthday_Teddy_Studio_Setup.jpg" 1920
Optimize-Image "c:\Users\User_PC\OneDrive\Desktop\DecorSpot\family_joy.jpg" "$destDir\07_Family_Maternity_Connection.jpg" 1920
Optimize-Image "c:\Users\User_PC\OneDrive\Desktop\DecorSpot\commercial_beauty.jpg" "$destDir\08_Commercial_Brand_Styling.jpg" 1920
Optimize-Image "c:\Users\User_PC\OneDrive\Desktop\DecorSpot\img3.JPG" "$destDir\09_Newborn_Floral_Swaddle.jpg" 1920

Get-ChildItem -Path $destDir | Select-Object Name, Length
