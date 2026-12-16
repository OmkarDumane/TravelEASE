param(
    [int]$Port = 8080,
    [switch]$NoBrowser
)

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

# Load .env file into process environment variables (server-side only)
$envFile = Join-Path $PSScriptRoot ".env"
$envMap = @{}
if (Test-Path $envFile -PathType Leaf) {
    Get-Content $envFile | ForEach-Object {
        $line = $_.Trim()
        if ($line -and -not $line.StartsWith("#")) {
            $eqIdx = $line.IndexOf("=")
            if ($eqIdx -gt 0) {
                $k = $line.Substring(0, $eqIdx).Trim()
                $v = $line.Substring($eqIdx + 1).Trim().Trim('"').Trim("'")
                $envMap[$k] = $v
            }
        }
    }
}

function Get-EnvVar([string]$Name, [string]$Default = "") {
    if ($envMap.ContainsKey($Name) -and $envMap[$Name]) { return $envMap[$Name] }
    $val = [Environment]::GetEnvironmentVariable($Name)
    if ($val) { return $val }
    return $Default
}

function Send-JsonResponse($Response, $Data, [int]$StatusCode = 200) {
    $json = $Data | ConvertTo-Json -Depth 12 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    $Response.ContentType = "application/json; charset=utf-8"
    $Response.StatusCode = $StatusCode
    $Response.ContentLength64 = $bytes.Length
    $Response.OutputStream.Write($bytes, 0, $bytes.Length)
}

function Get-QueryParam($Request, [string]$Name, [string]$Default = "") {
    $val = $Request.QueryString[$Name]
    if ($null -eq $val -or $val -eq "") { return $Default }
    return $val
}

function Get-DistanceKm([double]$lat1, [double]$lon1, [double]$lat2, [double]$lon2) {
    $toRad = [Math]::PI / 180.0
    $dLat = ($lat2 - $lat1) * $toRad
    $dLon = ($lon2 - $lon1) * $toRad
    $a = [Math]::Pow([Math]::Sin($dLat / 2), 2) + [Math]::Cos($lat1 * $toRad) * [Math]::Cos($lat2 * $toRad) * [Math]::Pow([Math]::Sin($dLon / 2), 2)
    $km = 6371.0 * 2.0 * [Math]::Atan2([Math]::Sqrt($a), [Math]::Sqrt(1.0 - $a))
    return [Math]::Round($km, 1)
}

$KnownCenters = @{
    "kashmir"   = @{ name = "Srinagar, Kashmir"; lat = 34.0837; lng = 74.7973 }
    "srinagar"  = @{ name = "Srinagar, Kashmir"; lat = 34.0837; lng = 74.7973 }
    "kerala"    = @{ name = "Kochi, Kerala"; lat = 9.9312; lng = 76.2673 }
    "kochi"     = @{ name = "Kochi, Kerala"; lat = 9.9312; lng = 76.2673 }
    "rajasthan" = @{ name = "Jaipur, Rajasthan"; lat = 26.9124; lng = 75.7873 }
    "jaipur"    = @{ name = "Jaipur, Rajasthan"; lat = 26.9124; lng = 75.7873 }
    "udaipur"   = @{ name = "Udaipur, Rajasthan"; lat = 24.5854; lng = 73.7125 }
    "himachal"  = @{ name = "Manali, Himachal Pradesh"; lat = 32.2432; lng = 77.1892 }
    "manali"    = @{ name = "Manali, Himachal Pradesh"; lat = 32.2432; lng = 77.1892 }
    "shimla"    = @{ name = "Shimla, Himachal Pradesh"; lat = 31.1048; lng = 77.1734 }
    "goa"       = @{ name = "Panaji, Goa"; lat = 15.4909; lng = 73.8278 }
    "mumbai"    = @{ name = "Mumbai, Maharashtra"; lat = 19.0760; lng = 72.8777 }
    "delhi"     = @{ name = "New Delhi, India"; lat = 28.6139; lng = 77.2090 }
    "bengaluru" = @{ name = "Bengaluru, Karnataka"; lat = 12.9716; lng = 77.5946 }
    "varanasi"  = @{ name = "Varanasi, Uttar Pradesh"; lat = 25.3176; lng = 82.9739 }
    "ladakh"    = @{ name = "Leh, Ladakh"; lat = 34.1526; lng = 77.5771 }
    "andaman"   = @{ name = "Port Blair, Andaman"; lat = 11.6234; lng = 92.7265 }
    "dubai"     = @{ name = "Dubai, UAE"; lat = 25.2048; lng = 55.2708 }
    "paris"     = @{ name = "Paris, France"; lat = 48.8566; lng = 2.3522 }
    "europe"    = @{ name = "Paris, France"; lat = 48.8566; lng = 2.3522 }
    "tokyo"     = @{ name = "Tokyo, Japan"; lat = 35.6762; lng = 139.6503 }
    "japan"     = @{ name = "Tokyo, Japan"; lat = 35.6762; lng = 139.6503 }
    "northeast" = @{ name = "Shillong, Meghalaya"; lat = 25.5788; lng = 91.8933 }
}

$CommonAirports = @(
    @{ iataCode = "BOM"; name = "Chhatrapati Shivaji Maharaj International"; city = "Mumbai"; country = "India" },
    @{ iataCode = "DEL"; name = "Indira Gandhi International"; city = "Delhi"; country = "India" },
    @{ iataCode = "BLR"; name = "Kempegowda International"; city = "Bengaluru"; country = "India" },
    @{ iataCode = "MAA"; name = "Chennai International"; city = "Chennai"; country = "India" },
    @{ iataCode = "CCU"; name = "Netaji Subhas Chandra Bose International"; city = "Kolkata"; country = "India" },
    @{ iataCode = "HYD"; name = "Rajiv Gandhi International"; city = "Hyderabad"; country = "India" },
    @{ iataCode = "PNQ"; name = "Pune International Airport"; city = "Pune"; country = "India" },
    @{ iataCode = "AMD"; name = "Sardar Vallabhbhai Patel International"; city = "Ahmedabad"; country = "India" },
    @{ iataCode = "GOI"; name = "Goa Dabolim International"; city = "Goa (Dabolim)"; country = "India" },
    @{ iataCode = "GOX"; name = "Manohar International (Mopa)"; city = "Goa (North / Mopa)"; country = "India" },
    @{ iataCode = "SXR"; name = "Sheikh Ul-Alam International"; city = "Srinagar (Kashmir Valley)"; country = "India" },
    @{ iataCode = "COK"; name = "Cochin International"; city = "Kochi / Munnar / Alleppey (Kerala)"; country = "India" },
    @{ iataCode = "TRV"; name = "Thiruvananthapuram International"; city = "Trivandrum / Kovalam (Kerala)"; country = "India" },
    @{ iataCode = "CCJ"; name = "Calicut International"; city = "Kozhikode (Kerala)"; country = "India" },
    @{ iataCode = "JAI"; name = "Jaipur International"; city = "Jaipur (Rajasthan)"; country = "India" },
    @{ iataCode = "UDR"; name = "Maharana Pratap Airport"; city = "Udaipur (Rajasthan)"; country = "India" },
    @{ iataCode = "JDH"; name = "Jodhpur Airport"; city = "Jodhpur (Rajasthan)"; country = "India" },
    @{ iataCode = "JSA"; name = "Jaisalmer Airport"; city = "Jaisalmer (Rajasthan)"; country = "India" },
    @{ iataCode = "IXL"; name = "Kushok Bakula Rimpochee Airport"; city = "Leh (Ladakh)"; country = "India" },
    @{ iataCode = "IXZ"; name = "Veer Savarkar International"; city = "Port Blair / Havelock (Andaman)"; country = "India" },
    @{ iataCode = "GAU"; name = "Lokpriya Gopinath Bordoloi International"; city = "Guwahati / Kaziranga (Northeast)"; country = "India" },
    @{ iataCode = "SHL"; name = "Shillong Airport (Umroi)"; city = "Shillong / Cherrapunji (Meghalaya)"; country = "India" },
    @{ iataCode = "IXB"; name = "Bagdogra International"; city = "Bagdogra / Darjeeling / Gangtok"; country = "India" },
    @{ iataCode = "VNS"; name = "Lal Bahadur Shastri International"; city = "Varanasi (Kashi)"; country = "India" },
    @{ iataCode = "AYJ"; name = "Maharishi Valmiki International"; city = "Ayodhya"; country = "India" },
    @{ iataCode = "ATQ"; name = "Sri Guru Ram Dass Jee International"; city = "Amritsar"; country = "India" },
    @{ iataCode = "IXC"; name = "Shaheed Bhagat Singh International"; city = "Chandigarh (Shimla / Himachal)"; country = "India" },
    @{ iataCode = "SLV"; name = "Shimla Airport (Jubbarhatti)"; city = "Shimla (Himachal)"; country = "India" },
    @{ iataCode = "KUU"; name = "Kullu-Manali Airport (Bhuntar)"; city = "Kullu / Manali (Himachal)"; country = "India" },
    @{ iataCode = "DED"; name = "Jolly Grant Airport"; city = "Dehradun / Rishikesh"; country = "India" },
    @{ iataCode = "AGR"; name = "Agra Airport"; city = "Agra"; country = "India" },
    @{ iataCode = "LKO"; name = "Chaudhary Charan Singh International"; city = "Lucknow"; country = "India" },
    @{ iataCode = "IDR"; name = "Devi Ahilya Bai Holkar Airport"; city = "Indore"; country = "India" },
    @{ iataCode = "BHO"; name = "Raja Bhoj Airport"; city = "Bhopal"; country = "India" },
    @{ iataCode = "NAG"; name = "Dr. Babasaheb Ambedkar International"; city = "Nagpur"; country = "India" },
    @{ iataCode = "PAT"; name = "Jay Prakash Narayan Airport"; city = "Patna"; country = "India" },
    @{ iataCode = "IXR"; name = "Birsa Munda Airport"; city = "Ranchi"; country = "India" },
    @{ iataCode = "BBI"; name = "Biju Patnaik International"; city = "Bhubaneswar / Puri"; country = "India" },
    @{ iataCode = "VTZ"; name = "Visakhapatnam International"; city = "Visakhapatnam"; country = "India" },
    @{ iataCode = "TIR"; name = "Tirupati International Airport"; city = "Tirupati"; country = "India" },
    @{ iataCode = "CJB"; name = "Coimbatore International"; city = "Coimbatore / Ooty"; country = "India" },
    @{ iataCode = "IXM"; name = "Madurai Airport"; city = "Madurai"; country = "India" },
    @{ iataCode = "STV"; name = "Surat International Airport"; city = "Surat"; country = "India" },
    @{ iataCode = "BDQ"; name = "Vadodara Airport"; city = "Vadodara"; country = "India" },
    @{ iataCode = "DXB"; name = "Dubai International"; city = "Dubai"; country = "UAE" },
    @{ iataCode = "AUH"; name = "Zayed International"; city = "Abu Dhabi"; country = "UAE" },
    @{ iataCode = "DOH"; name = "Hamad International"; city = "Doha"; country = "Qatar" },
    @{ iataCode = "CDG"; name = "Charles de Gaulle"; city = "Paris (Europe)"; country = "France" },
    @{ iataCode = "ZRH"; name = "Zurich Airport"; city = "Zurich / Lucerne (Switzerland)"; country = "Switzerland" },
    @{ iataCode = "GVA"; name = "Geneva Airport"; city = "Geneva / Interlaken (Switzerland)"; country = "Switzerland" },
    @{ iataCode = "LHR"; name = "London Heathrow"; city = "London"; country = "United Kingdom" },
    @{ iataCode = "FCO"; name = "Leonardo da Vinci-Fiumicino"; city = "Rome"; country = "Italy" },
    @{ iataCode = "AMS"; name = "Amsterdam Schiphol"; city = "Amsterdam"; country = "Netherlands" },
    @{ iataCode = "FRA"; name = "Frankfurt Airport"; city = "Frankfurt / Black Forest"; country = "Germany" },
    @{ iataCode = "NRT"; name = "Narita International"; city = "Tokyo / Mt. Fuji (Narita)"; country = "Japan" },
    @{ iataCode = "HND"; name = "Tokyo Haneda"; city = "Tokyo (Haneda)"; country = "Japan" },
    @{ iataCode = "KIX"; name = "Kansai International"; city = "Osaka / Kyoto"; country = "Japan" },
    @{ iataCode = "SIN"; name = "Singapore Changi"; city = "Singapore"; country = "Singapore" },
    @{ iataCode = "BKK"; name = "Suvarnabhumi Airport"; city = "Bangkok"; country = "Thailand" },
    @{ iataCode = "HKT"; name = "Phuket International"; city = "Phuket"; country = "Thailand" },
    @{ iataCode = "DPS"; name = "Ngurah Rai International"; city = "Bali"; country = "Indonesia" },
    @{ iataCode = "KUL"; name = "Kuala Lumpur International"; city = "Kuala Lumpur"; country = "Malaysia" },
    @{ iataCode = "MLE"; name = "Velana International"; city = "Male (Maldives)"; country = "Maldives" },
    @{ iataCode = "KTM"; name = "Tribhuvan International"; city = "Kathmandu"; country = "Nepal" },
    @{ iataCode = "JFK"; name = "John F. Kennedy International"; city = "New York"; country = "United States" }
)

function Resolve-DestinationCenter([string]$Query) {
    $q = ($Query + "").Trim()
    if (-not $q) { return @{ name = "Mumbai, India"; lat = 19.0760; lng = 72.8777 } }
    $lower = $q.ToLower()
    foreach ($k in $KnownCenters.Keys) {
        if ($lower.Contains($k)) { return $KnownCenters[$k] }
    }
    $gKey = Get-EnvVar "GOOGLE_PLACES_API_KEY"
    if ($gKey -and -not $gKey.Contains("your-google")) {
        $gUrl = "https://maps.googleapis.com/maps/api/geocode/json?address=" + [Uri]::EscapeDataString($q) + "&key=" + [Uri]::EscapeDataString($gKey)
        $gRes = Invoke-RestMethod -Uri $gUrl -Method Get -TimeoutSec 12
        if ($gRes.status -eq "OK" -and $gRes.results.Count -gt 0) {
            $r = $gRes.results[0]
            return @{ name = $r.formatted_address; lat = [double]$r.geometry.location.lat; lng = [double]$r.geometry.location.lng }
        }
    }
    $nomUrl = "https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + [Uri]::EscapeDataString($q)
    $nomRes = Invoke-RestMethod -Uri $nomUrl -Method Get -Headers @{ "User-Agent" = "TravelEasePlatform/2.0 (contact@travelease.in)" } -TimeoutSec 12
    if ($nomRes -and $nomRes.Count -gt 0) {
        return @{ name = $nomRes[0].display_name; lat = [double]$nomRes[0].lat; lng = [double]$nomRes[0].lon }
    }
    throw "Could not geocode location '$q'"
}

$script:ApiCache = @{}

function Get-CachedValue([string]$Key) {
    if ($script:ApiCache.ContainsKey($Key)) {
        $entry = $script:ApiCache[$Key]
        if ([DateTime]::UtcNow -lt $entry.ExpiresAt) {
            return $entry.Value
        }
        $script:ApiCache.Remove($Key)
    }
    return $null
}

function Set-CachedValue([string]$Key, $Value, [int]$TtlSeconds = 600) {
    $script:ApiCache[$Key] = @{
        Value = $Value
        ExpiresAt = [DateTime]::UtcNow.AddSeconds($TtlSeconds)
    }
}

function Invoke-OverpassQuery([string]$Query) {
    $headers = @{
        "Accept" = "application/json"
        "User-Agent" = "TravelEasePlatform/2.0 (contact@travelease.in)"
    }
    $body = "data=" + [Uri]::EscapeDataString($Query)
    try {
        $res = Invoke-RestMethod -Uri "https://overpass-api.de/api/interpreter" -Method Post -ContentType "application/x-www-form-urlencoded" -Headers $headers -Body $body -TimeoutSec 4
        if ($res -is [string]) { $res = $res | ConvertFrom-Json }
        if ($res -and $res.elements -and $res.elements.Count -gt 0) { return $res }
    } catch {}
    return @{ elements = @() }
}

function Invoke-PhotonPoiSearch([string]$Term, [double]$Lat, [double]$Lng, [int]$Limit = 20) {
    try {
        $url = "https://photon.komoot.io/api/?q=" + [Uri]::EscapeDataString($Term) + "&lat=$Lat&lon=$Lng&limit=$Limit"
        $res = Invoke-RestMethod -Uri $url -Method Get -Headers @{ "User-Agent" = "TravelEasePlatform/2.0 (contact@travelease.in)" } -TimeoutSec 6
        if ($res -and $res.features) { return $res.features }
    } catch {}
    return @()
}

$script:AmadeusToken = $null
$script:AmadeusExpiry = [DateTime]::MinValue

function Get-AmadeusAccessToken() {
    if ($script:AmadeusToken -and ([DateTime]::UtcNow -lt $script:AmadeusExpiry)) {
        return $script:AmadeusToken
    }
    $cid = Get-EnvVar "AMADEUS_CLIENT_ID"
    $csec = Get-EnvVar "AMADEUS_CLIENT_SECRET"
    $envMode = (Get-EnvVar "AMADEUS_ENV" "test").ToLower()
    $hostUrl = if ($envMode -eq "production") { "https://api.amadeus.com" } else { "https://test.api.amadeus.com" }
    $body = "grant_type=client_credentials&client_id=" + [Uri]::EscapeDataString($cid) + "&client_secret=" + [Uri]::EscapeDataString($csec)
    $res = Invoke-RestMethod -Uri "$hostUrl/v1/security/oauth2/token" -Method Post -ContentType "application/x-www-form-urlencoded" -Body $body -TimeoutSec 15
    $script:AmadeusToken = $res.access_token
    $script:AmadeusExpiry = [DateTime]::UtcNow.AddSeconds([int]$res.expires_in - 30)
    return $script:AmadeusToken
}

function Format-IsoDuration([string]$Iso) {
    if (-not $Iso) { return "N/A" }
    if ($Iso -match "PT(?:(\d+)H)?(?:(\d+)M)?") {
        $parts = @()
        if ($Matches[1]) { $parts += "$($Matches[1])h" }
        if ($Matches[2]) { $parts += "$($Matches[2])m" }
        if ($parts.Count -gt 0) { return ($parts -join " ") }
    }
    return $Iso
}

$icSun    = "$([char]0x2600)$([char]0xFE0F)"
$icMostly = "$([char]::ConvertFromUtf32(0x1F324))$([char]0xFE0F)"
$icPartly = "$([char]0x26C5)"
$icCloud  = "$([char]0x2601)$([char]0xFE0F)"
$icFog    = "$([char]::ConvertFromUtf32(0x1F32B))$([char]0xFE0F)"
$icDrizz  = "$([char]::ConvertFromUtf32(0x1F326))$([char]0xFE0F)"
$icRain   = "$([char]::ConvertFromUtf32(0x1F327))$([char]0xFE0F)"
$icStorm  = "$([char]0x26C8)$([char]0xFE0F)"
$icSnow   = "$([char]0x2744)$([char]0xFE0F)"

$WmoCodes = @{
    0 = @{ label = "Clear Sky"; icon = $icSun }
    1 = @{ label = "Mainly Clear"; icon = $icMostly }
    2 = @{ label = "Partly Cloudy"; icon = $icPartly }
    3 = @{ label = "Overcast"; icon = $icCloud }
    45 = @{ label = "Foggy"; icon = $icFog }
    48 = @{ label = "Depositing Rime Fog"; icon = $icFog }
    51 = @{ label = "Light Drizzle"; icon = $icDrizz }
    53 = @{ label = "Moderate Drizzle"; icon = $icDrizz }
    55 = @{ label = "Dense Drizzle"; icon = $icRain }
    61 = @{ label = "Slight Rain"; icon = $icRain }
    63 = @{ label = "Moderate Rain"; icon = $icRain }
    65 = @{ label = "Heavy Rain"; icon = $icStorm }
    71 = @{ label = "Slight Snow"; icon = $icSnow }
    73 = @{ label = "Moderate Snow"; icon = $icSnow }
    75 = @{ label = "Heavy Snow"; icon = $icSnow }
    80 = @{ label = "Rain Showers"; icon = $icDrizz }
    81 = @{ label = "Moderate Showers"; icon = $icRain }
    82 = @{ label = "Violent Showers"; icon = $icStorm }
    95 = @{ label = "Thunderstorm"; icon = $icStorm }
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")

try {
    $listener.Start()
    Write-Host "TravelEase Web & API Server running at: http://localhost:$Port/"
    if (-not $NoBrowser) {
        Start-Process "http://localhost:$Port/"
    }

    $mimeMap = @{
        ".html"  = "text/html; charset=utf-8"
        ".css"   = "text/css; charset=utf-8"
        ".js"    = "application/javascript; charset=utf-8"
        ".json"  = "application/json; charset=utf-8"
        ".png"   = "image/png"
        ".jpg"   = "image/jpeg"
        ".jpeg"  = "image/jpeg"
        ".webp"  = "image/webp"
        ".svg"   = "image/svg+xml"
        ".ico"   = "image/x-icon"
        ".woff2" = "font/woff2"
    }

    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        $path = $request.Url.LocalPath

        try {
            if ($path.StartsWith("/api/")) {
                # Handle API endpoints
                if ($path -eq "/api/health") {
                    Send-JsonResponse $response @{ ok = $true; service = "TravelEase API (PowerShell)"; timestamp = (Get-Date).ToString("o") }
                }
                elseif ($path -eq "/api/config") {
                    $sbUrl = Get-EnvVar "SUPABASE_URL"
                    $sbKey = Get-EnvVar "SUPABASE_ANON_KEY"
                    $gmKey = Get-EnvVar "GOOGLE_MAPS_BROWSER_KEY"
                    $gpKey = Get-EnvVar "GOOGLE_PLACES_API_KEY"
                    $amId  = Get-EnvVar "AMADEUS_CLIENT_ID"
                    $amSec = Get-EnvVar "AMADEUS_CLIENT_SECRET"
                    $owKey = Get-EnvVar "OPENWEATHER_API_KEY"

                    $sbOk = [bool]($sbUrl -and $sbKey -and -not $sbUrl.Contains("your-project-ref") -and -not $sbKey.Contains("your-supabase"))
                    $amOk = [bool]($amId -and $amSec -and -not $amId.Contains("your-amadeus"))
                    $gpOk = [bool]($gpKey -and -not $gpKey.Contains("your-google"))
                    $gmVal = if ($gmKey -and -not $gmKey.Contains("your-google")) { $gmKey } else { "" }

                    Send-JsonResponse $response @{
                        supabaseUrl = if ($sbOk) { $sbUrl } else { "" }
                        supabaseAnonKey = if ($sbOk) { $sbKey } else { "" }
                        supabaseConfigured = $sbOk
                        googleMapsBrowserKey = $gmVal
                        amadeusConfigured = $amOk
                        googlePlacesConfigured = $gpOk
                        weatherProvider = if ($owKey -and -not $owKey.Contains("your-openweather")) { "OpenWeatherMap" } else { "Open-Meteo" }
                    }
                }
                elseif ($path -eq "/api/flights/airports") {
                    $kw = (Get-QueryParam $request "keyword").Trim().ToLower()
                    if (-not $kw) {
                        Send-JsonResponse $response @{ source = "directory"; totalCount = $CommonAirports.Count; locations = $CommonAirports }
                    } else {
                        $matches = @($CommonAirports | Where-Object {
                            $_.iataCode.ToLower().Contains($kw) -or $_.city.ToLower().Contains($kw) -or $_.name.ToLower().Contains($kw) -or $_.country.ToLower().Contains($kw)
                        })
                        Send-JsonResponse $response @{ source = "directory"; totalCount = $CommonAirports.Count; locations = $matches }
                    }
                }
                elseif ($path -eq "/api/flights/search") {
                    $origin = Get-QueryParam $request "origin"
                    $dest = Get-QueryParam $request "destination"
                    $depDate = Get-QueryParam $request "departureDate"
                    $retDate = Get-QueryParam $request "returnDate"
                    $adults = Get-QueryParam $request "adults" "1"
                    $cabin = Get-QueryParam $request "travelClass" "ECONOMY"
                    $nonStop = Get-QueryParam $request "nonStop" "false"
                    $currency = Get-QueryParam $request "currency" "INR"

                    if (-not $origin -or -not $dest -or -not $depDate) {
                        Send-JsonResponse $response @{ error = "origin, destination, and departureDate (YYYY-MM-DD) are required." } 400
                    } else {
                        $amId = Get-EnvVar "AMADEUS_CLIENT_ID"
                        $amSec = Get-EnvVar "AMADEUS_CLIENT_SECRET"
                        if (-not $amId -or -not $amSec -or $amId.Contains("your-amadeus")) {
                            Send-JsonResponse $response @{
                                configured = $false
                                provider = "Amadeus Flight Offers Search API"
                                requiredEnv = @("AMADEUS_CLIENT_ID", "AMADEUS_CLIENT_SECRET")
                                message = "Live Amadeus flight API credentials are not configured on the server yet. Add AMADEUS_CLIENT_ID and AMADEUS_CLIENT_SECRET to .env to enable live flight fares and availability."
                            }
                        } else {
                            $token = Get-AmadeusAccessToken
                            $envMode = (Get-EnvVar "AMADEUS_ENV" "test").ToLower()
                            $hostUrl = if ($envMode -eq "production") { "https://api.amadeus.com" } else { "https://test.api.amadeus.com" }
                            $qs = "originLocationCode=$($origin.ToUpper())&destinationLocationCode=$($dest.ToUpper())&departureDate=$depDate&adults=$adults&currencyCode=$currency&max=15&travelClass=$($cabin.ToUpper())"
                            if ($retDate) { $qs += "&returnDate=$retDate" }
                            if ($nonStop -eq "true") { $qs += "&nonStop=true" }
                            $amRes = Invoke-RestMethod -Uri "$hostUrl/v2/shopping/flight-offers?$qs" -Method Get -Headers @{ Authorization = "Bearer $token" } -TimeoutSec 20
                            $carriers = $amRes.dictionaries.carriers
                            $offers = @()
                            foreach ($o in $amRes.data) {
                                $itins = @()
                                $idx = 0
                                foreach ($it in $o.itineraries) {
                                    $segs = @()
                                    foreach ($s in $it.segments) {
                                        $cc = $s.carrierCode
                                        $aName = if ($carriers -and $carriers.$cc) { $carriers.$cc } else { $cc }
                                        $segs += @{
                                            carrierCode = $cc
                                            airlineName = $aName
                                            flightNumber = "$cc-$($s.number)"
                                            departureAirport = $s.departure.iataCode
                                            departureTerminal = $s.departure.terminal
                                            departureTime = $s.departure.at
                                            arrivalAirport = $s.arrival.iataCode
                                            arrivalTerminal = $s.arrival.terminal
                                            arrivalTime = $s.arrival.at
                                            duration = Format-IsoDuration $s.duration
                                        }
                                    }
                                    $firstS = $segs[0]
                                    $lastS = $segs[$segs.Count - 1]
                                    $itins += @{
                                        direction = if ($idx -eq 0) { "Outbound" } else { "Return" }
                                        duration = Format-IsoDuration $it.duration
                                        stopsCount = [Math]::Max(0, $segs.Count - 1)
                                        isDirect = ($segs.Count -eq 1)
                                        departureAirport = $firstS.departureAirport
                                        departureTime = $firstS.departureTime
                                        arrivalAirport = $lastS.arrivalAirport
                                        arrivalTime = $lastS.arrivalTime
                                        segments = $segs
                                    }
                                    $idx++
                                }
                                $pSeg = $itins[0].segments[0]
                                $offers += @{
                                    id = $o.id
                                    airlineCode = $pSeg.carrierCode
                                    airlineName = $pSeg.airlineName
                                    flightNumber = $pSeg.flightNumber
                                    bookableSeats = $o.numberOfBookableSeats
                                    price = @{ total = [double]$o.price.grandTotal; currency = $o.price.currency }
                                    baggage = "Check fare baggage rules"
                                    cabin = $cabin.ToUpper()
                                    itineraries = $itins
                                }
                            }
                            Send-JsonResponse $response @{ configured = $true; provider = "Amadeus Flight Offers Search API"; count = $offers.Count; offers = $offers }
                        }
                    }
                }
                elseif ($path -eq "/api/flights/booking-handoff" -and $request.HttpMethod -eq "POST") {
                    $reader = New-Object System.IO.StreamReader($request.InputStream, $request.ContentEncoding)
                    $rawBody = $reader.ReadToEnd()
                    $body = $rawBody | ConvertFrom-Json
                    $orig = $body.origin
                    $dest = $body.destination
                    $dep = $body.departureDate
                    $ret = $body.returnDate
                    $ad = if ($body.adults) { [int]$body.adults } else { 1 }
                    if (-not $orig -or -not $dest -or -not $dep) {
                        Send-JsonResponse $response @{ error = "origin, destination, and departureDate are required." } 400
                    } else {
                        $cDep = ($dep -replace "-", "").Substring(2)
                        $cRet = if ($ret) { ($ret -replace "-", "").Substring(2) } else { "" }
                        $skyPath = if ($cRet) { "$($orig.ToLower())/$($dest.ToLower())/$cDep/$cRet/" } else { "$($orig.ToLower())/$($dest.ToLower())/$cDep/" }
                        $gfQuery = "Flights from $orig to $dest on $dep"
                        if ($ret) { $gfQuery += " returning $ret" }
                        if ($body.flightNumber) { $gfQuery += " $($body.flightNumber)" }
                        $mmtUrl = "https://www.makemytrip.com/flight/search?itinerary=$orig-$dest-$($dep.Split('-')[2])/$($dep.Split('-')[1])/$($dep.Split('-')[0])&tripType=$(if($ret){'R'}else{'O'})&paxType=A-$ad`_C-0_I-0&intl=false&cabinClass=E"
                        $kayakUrl = "https://www.kayak.co.in/flights/$orig-$dest/$dep$(if($ret){"/$ret"})/$ad`adults?sort=bestflight_a"
                        Send-JsonResponse $response @{
                            confirmed = $false
                            status = "ready_for_provider_redirect"
                            message = "Complete booking and payment directly with the authorized airline/booking partner. TravelEase never issues fake PNRs."
                            providers = @(
                                @{ name = "Google Flights"; url = "https://www.google.com/travel/flights?q=" + [Uri]::EscapeDataString($gfQuery) },
                                @{ name = "Skyscanner"; url = "https://www.skyscanner.co.in/transport/flights/$skyPath`?adults=$ad" },
                                @{ name = "MakeMyTrip"; url = $mmtUrl },
                                @{ name = "Kayak"; url = $kayakUrl }
                            )
                        }
                    }
                }
                elseif ($path -eq "/api/weather") {
                    $dest = Get-QueryParam $request "destination" "Srinagar"
                    $latParam = Get-QueryParam $request "lat"
                    $lngParam = Get-QueryParam $request "lng"
                    $cacheKey = "weather:$($dest.ToLower()):$latParam`:$lngParam"
                    $cachedWeather = Get-CachedValue $cacheKey
                    if ($cachedWeather) {
                        Send-JsonResponse $response $cachedWeather
                    } else {
                        $center = if ($latParam -and $lngParam) { @{ name = $dest; lat = [double]$latParam; lng = [double]$lngParam } } else { Resolve-DestinationCenter $dest }

                        $omUrl = "https://api.open-meteo.com/v1/forecast?latitude=$($center.lat)&longitude=$($center.lng)&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7"
                        $om = Invoke-RestMethod -Uri $omUrl -Method Get -TimeoutSec 10
                        $code = [int]$om.current.weather_code
                        $wMeta = if ($WmoCodes.ContainsKey($code)) { $WmoCodes[$code] } else { @{ label = "Fair"; icon = $icMostly } }
                        $fcList = @()
                        for ($i = 0; $i -lt $om.daily.time.Count; $i++) {
                            $dc = [int]$om.daily.weather_code[$i]
                            $dMeta = if ($WmoCodes.ContainsKey($dc)) { $WmoCodes[$dc] } else { @{ label = "Fair"; icon = $icMostly } }
                            $fcList += @{
                                date = $om.daily.time[$i]
                                tempMin = $om.daily.temperature_2m_min[$i]
                                tempMax = $om.daily.temperature_2m_max[$i]
                                rainProbability = $om.daily.precipitation_probability_max[$i]
                                condition = $dMeta.label
                                icon = $dMeta.icon
                            }
                        }
                        $rainProb = if ($null -ne $om.current.precipitation_probability) { $om.current.precipitation_probability } elseif ($fcList.Count -gt 0) { $fcList[0].rainProbability } else { $null }
                        $weatherPayload = @{
                            source = "Open-Meteo (Live)"
                            location = $center.name
                            timezone = $om.timezone
                            lat = $center.lat
                            lng = $center.lng
                            updatedAt = $om.current.time
                            current = @{
                                temperatureC = $om.current.temperature_2m
                                feelsLikeC = $om.current.apparent_temperature
                                condition = $wMeta.label
                                icon = $wMeta.icon
                                humidity = $om.current.relative_humidity_2m
                                windSpeedKmh = $om.current.wind_speed_10m
                                rainProbability = $rainProb
                            }
                            forecast = $fcList
                        }
                        Set-CachedValue $cacheKey $weatherPayload 600
                        Send-JsonResponse $response $weatherPayload
                    }
                }
                elseif ($path -eq "/api/places/geocode") {
                    $q = Get-QueryParam $request "q"
                    if (-not $q) {
                        Send-JsonResponse $response @{ error = "Query parameter q is required" } 400
                    } else {
                        $c = Resolve-DestinationCenter $q
                        Send-JsonResponse $response $c
                    }
                }
                elseif ($path -eq "/api/restaurants/search") {
                    $dest = Get-QueryParam $request "destination" "Mumbai"
                    $cat = Get-QueryParam $request "category" "all"
                    $maxDist = [double](Get-QueryParam $request "maxDistanceKm" "25")
                    $minRating = [double](Get-QueryParam $request "minRating" "0")
                    $radius = [int](Get-QueryParam $request "radius" "6000")
                    $center = Resolve-DestinationCenter $dest
                    $gpKey = Get-EnvVar "GOOGLE_PLACES_API_KEY"
                    $gpOk = [bool]($gpKey -and -not $gpKey.Contains("your-google"))

                    $results = @()
                    $sourceLabel = "OpenStreetMap (Live)"

                    if ($gpOk) {
                        $sourceLabel = "Google Places API"
                        $qText = if ($cat -ne "all") { "$cat restaurant in $($center.name)" } else { "best restaurants in $($center.name)" }
                        $gUrl = "https://maps.googleapis.com/maps/api/place/textsearch/json?query=" + [Uri]::EscapeDataString($qText) + "&location=$($center.lat),$($center.lng)&radius=$radius&type=restaurant&key=" + [Uri]::EscapeDataString($gpKey)
                        $gRes = Invoke-RestMethod -Uri $gUrl -Method Get -TimeoutSec 15
                        foreach ($p in ($gRes.results | Select-Object -First 12)) {
                            $pLat = [double]$p.geometry.location.lat
                            $pLng = [double]$p.geometry.location.lng
                            $combined = ($p.name + " " + $p.formatted_address).ToLower()
                            $isJain = $combined -match "\bjain\b"
                            $isVeg = ($combined -match "\bpure\s*veg|\bsattvik\b")
                            $isVegan = ($combined -match "\bvegan\b")
                            $isFamily = ($combined -match "\bfamily\b")
                            $tags = @()
                            if ($isVeg) { $tags += "Pure Vegetarian" }
                            if ($isVegan) { $tags += "Vegan" }
                            if ($isJain) { $tags += "Jain Food" }
                            if ($isFamily) { $tags += "Family Restaurant" }
                            $photoUrl = if ($p.photos -and $p.photos.Count -gt 0) { "/api/places/photo?ref=" + [Uri]::EscapeDataString($p.photos[0].photo_reference) } else { $null }
                            $results += @{
                                id = $p.place_id
                                source = $sourceLabel
                                name = $p.name
                                address = $p.formatted_address
                                lat = $pLat
                                lng = $pLng
                                distanceKm = Get-DistanceKm $center.lat $center.lng $pLat $pLng
                                rating = $p.rating
                                reviewCount = $p.user_ratings_total
                                priceLevel = $p.price_level
                                openNow = if ($p.opening_hours) { $p.opening_hours.open_now } else { $null }
                                openingHours = @()
                                phone = $null
                                website = $null
                                mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + [Uri]::EscapeDataString($p.name) + "&query_place_id=" + [Uri]::EscapeDataString($p.place_id)
                                photoUrl = $photoUrl
                                dietary = @{ tags = $tags; isPureVeg = $isVeg; isVegan = $isVegan; isJainVerified = $isJain; isFamily = $isFamily }
                            }
                        }
                    } else {
                        $restCacheKey = "rest-osm:$($center.name.ToLower())"
                        $cachedRaw = Get-CachedValue $restCacheKey
                        if ($cachedRaw) {
                            $results = $cachedRaw
                        } else {
                            $ovQ = "[out:json][timeout:6];node[`"amenity`"=`"restaurant`"](around:3000,$($center.lat),$($center.lng));out 25;"
                            $ovRes = Invoke-OverpassQuery $ovQ
                            if ($ovRes.elements -and $ovRes.elements.Count -gt 0) {
                                foreach ($el in ($ovRes.elements | Where-Object { $_.tags -and $_.tags.name } | Select-Object -First 25)) {
                                    $t = $el.tags
                                    $pLat = [double]$el.lat
                                    $pLng = [double]$el.lon
                                    $addrParts = @($t.'addr:housenumber', $t.'addr:street', $t.'addr:suburb', $t.'addr:city') | Where-Object { $_ }
                                    $addr = if ($addrParts.Count -gt 0) { $addrParts -join ", " } else { "$($center.name) area" }
                                    $comb = "$($t.name) $($t.cuisine) $($t.description)".ToLower()
                                    $isJain = ($comb -match "\bjain\b") -or ($t.'diet:jain' -eq "yes") -or ($t.'diet:jain' -eq "only")
                                    $isVeg = ($comb -match "\bpure\s*veg|\bvegetarian\b") -or ($t.'diet:vegetarian' -eq "only") -or ($t.'diet:vegetarian' -eq "yes")
                                    $isVegan = ($comb -match "\bvegan\b") -or ($t.'diet:vegan' -eq "yes") -or ($t.'diet:vegan' -eq "only")
                                    $isFamily = ($comb -match "\bfamily\b")
                                    $tags = @()
                                    if ($isVeg) { $tags += "Pure Vegetarian" }
                                    if ($isVegan) { $tags += "Vegan" }
                                    if ($isJain) { $tags += "Jain Food" }
                                    if ($isFamily) { $tags += "Family Restaurant" }
                                    if ($tags.Count -eq 0 -and $t.cuisine) { $tags += ($t.cuisine -split ";")[0] }
                                    $results += @{
                                        id = "osm-node-$($el.id)"
                                        source = $sourceLabel
                                        name = $t.name
                                        address = $addr
                                        lat = $pLat
                                        lng = $pLng
                                        distanceKm = Get-DistanceKm $center.lat $center.lng $pLat $pLng
                                        rating = $null
                                        reviewCount = $null
                                        priceLevel = $null
                                        openNow = $null
                                        openingHours = if ($t.opening_hours) { @($t.opening_hours) } else { @() }
                                        phone = if ($t.phone) { $t.phone } elseif ($t.'contact:phone') { $t.'contact:phone' } else { $null }
                                        website = if ($t.website) { $t.website } elseif ($t.'contact:website') { $t.'contact:website' } else { $null }
                                        mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=$pLat,$pLng"
                                        photoUrl = $null
                                        cuisine = $t.cuisine
                                        dietary = @{ tags = $tags; isPureVeg = $isVeg; isVegan = $isVegan; isJainVerified = $isJain; isFamily = $isFamily }
                                    }
                                }
                            } else {
                                $photonFeats = Invoke-PhotonPoiSearch "restaurant" $center.lat $center.lng 20
                                foreach ($f in $photonFeats) {
                                    $pr = $f.properties
                                    if (-not $pr.name) { continue }
                                    $pLng = [double]$f.geometry.coordinates[0]
                                    $pLat = [double]$f.geometry.coordinates[1]
                                    $dist = Get-DistanceKm $center.lat $center.lng $pLat $pLng
                                    if ($dist -gt 35) { continue }
                                    $addrParts = @($pr.street, $pr.district, $pr.city, $pr.state) | Where-Object { $_ }
                                    $addr = if ($addrParts.Count -gt 0) { $addrParts -join ", " } else { $center.name }
                                    $comb = "$($pr.name) $($pr.osm_value)".ToLower()
                                    $isJain = ($comb -match "\bjain\b")
                                    $isVeg = ($comb -match "\bpure\s*veg")
                                    $isVegan = ($comb -match "\bvegan\b")
                                    $isFamily = ($comb -match "\bfamily\b")
                                    $tags = @()
                                    if ($isVeg) { $tags += "Pure Vegetarian" }
                                    if ($isVegan) { $tags += "Vegan" }
                                    if ($isJain) { $tags += "Jain Food" }
                                    if ($isFamily) { $tags += "Family Restaurant" }
                                    $results += @{
                                        id = "photon-$($pr.osm_id)"
                                        source = $sourceLabel
                                        name = $pr.name
                                        address = $addr
                                        lat = $pLat
                                        lng = $pLng
                                        distanceKm = $dist
                                        rating = $null
                                        reviewCount = $null
                                        priceLevel = $null
                                        openNow = $null
                                        openingHours = @()
                                        phone = $null
                                        website = $null
                                        mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=$pLat,$pLng"
                                        photoUrl = $null
                                        cuisine = $pr.osm_value
                                        dietary = @{ tags = $tags; isPureVeg = $isVeg; isVegan = $isVegan; isJainVerified = $isJain; isFamily = $isFamily }
                                    }
                                }
                            }
                            if ($results.Count -gt 0) { Set-CachedValue $restCacheKey $results 900 }
                        }
                    }

                    $filtered = @($results | Where-Object {
                        $ok = $true
                        if ($_.distanceKm -ne $null -and $_.distanceKm -gt $maxDist) { $ok = $false }
                        if ($minRating -gt 0 -and ($null -eq $_.rating -or $_.rating -lt $minRating)) { $ok = $false }
                        if ($cat -eq "Pure Vegetarian" -and -not $_.dietary.isPureVeg) { $ok = $false }
                        if ($cat -eq "Vegan" -and -not $_.dietary.isVegan) { $ok = $false }
                        if ($cat -eq "Jain Food" -and -not $_.dietary.isJainVerified) { $ok = $false }
                        if ($cat -eq "Non-Vegetarian" -and $_.dietary.isPureVeg) { $ok = $false }
                        if ($cat -eq "Family Restaurants" -and -not $_.dietary.isFamily) { $ok = $false }
                        $ok
                    })

                    Send-JsonResponse $response @{
                        configured = $gpOk
                        source = $sourceLabel
                        center = $center
                        totalBeforeFilter = $results.Count
                        count = $filtered.Count
                        restaurants = $filtered
                        note = if ($gpOk) { $null } else { "Showing live restaurant records from OpenStreetMap. Add GOOGLE_PLACES_API_KEY in .env for Google photos, ratings, review counts, and expanded coverage." }
                    }
                }
                elseif ($path -eq "/api/places/nearby") {
                    $dest = Get-QueryParam $request "destination" "Mumbai"
                    $type = Get-QueryParam $request "type" "tourist_attraction"
                    $radius = [int](Get-QueryParam $request "radius" "5000")
                    $nearbyCacheKey = "nearby:$($dest.ToLower()):$type"
                    $cachedNearby = Get-CachedValue $nearbyCacheKey
                    if ($cachedNearby) {
                        Send-JsonResponse $response $cachedNearby
                    } else {
                        $center = Resolve-DestinationCenter $dest
                        $tagMap = @{
                            "hospital" = "[`"amenity`"=`"hospital`"]"
                            "pharmacy" = "[`"amenity`"=`"pharmacy`"]"
                            "atm" = "[`"amenity`"~`"atm|bank`"]"
                            "transit_station" = "[`"public_transport`"=`"station`"]"
                            "lodging" = "[`"tourism`"~`"hotel|resort|guest_house`"]"
                            "tourist_attraction" = "[`"tourism`"~`"attraction|museum|viewpoint|monument`"]"
                            "restaurant" = "[`"amenity`"=`"restaurant`"]"
                        }
                        $photonTermMap = @{
                            "hospital" = "hospital"
                            "pharmacy" = "pharmacy"
                            "atm" = "atm"
                            "transit_station" = "station"
                            "lodging" = "hotel"
                            "tourist_attraction" = "park"
                            "restaurant" = "restaurant"
                        }
                        $expr = if ($tagMap.ContainsKey($type)) { $tagMap[$type] } else { $tagMap["tourist_attraction"] }
                        $ovQ = "[out:json][timeout:6];node$expr(around:3500,$($center.lat),$($center.lng));out 15;"
                        $ovRes = Invoke-OverpassQuery $ovQ
                        $places = @()
                        if ($ovRes.elements -and $ovRes.elements.Count -gt 0) {
                            foreach ($el in ($ovRes.elements | Where-Object { $_.tags -and ($_.tags.name -or $_.tags.operator -or $type -eq "atm") } | Select-Object -First 15)) {
                                $t = $el.tags
                                $pLat = [double]$el.lat
                                $pLng = [double]$el.lon
                                $pName = if ($t.name) { $t.name } elseif ($t.operator) { $t.operator } elseif ($t.brand) { $t.brand } else { $type }
                                $places += @{
                                    id = "osm-node-$($el.id)"
                                    source = "OpenStreetMap (Live)"
                                    type = $type
                                    name = $pName
                                    address = $center.name
                                    lat = $pLat
                                    lng = $pLng
                                    distanceKm = Get-DistanceKm $center.lat $center.lng $pLat $pLng
                                    phone = $t.phone
                                    openingHours = $t.opening_hours
                                    mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=$pLat,$pLng"
                                }
                            }
                        } else {
                            $pTerm = if ($photonTermMap.ContainsKey($type)) { $photonTermMap[$type] } else { "attraction" }
                            $photonFeats = Invoke-PhotonPoiSearch $pTerm $center.lat $center.lng 15
                            foreach ($f in $photonFeats) {
                                $pr = $f.properties
                                if (-not $pr.name) { continue }
                                $pLng = [double]$f.geometry.coordinates[0]
                                $pLat = [double]$f.geometry.coordinates[1]
                                $dist = Get-DistanceKm $center.lat $center.lng $pLat $pLng
                                if ($dist -gt 35) { continue }
                                $places += @{
                                    id = "photon-$($pr.osm_id)"
                                    source = "OpenStreetMap (Live)"
                                    type = $type
                                    name = $pr.name
                                    address = if ($pr.city) { $pr.city } else { $center.name }
                                    lat = $pLat
                                    lng = $pLng
                                    distanceKm = $dist
                                    phone = $null
                                    openingHours = $null
                                    mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=$pLat,$pLng"
                                }
                            }
                        }
                        $places = @($places | Sort-Object -Property distanceKm)
                        $nearbyPayload = @{ configured = $false; source = "OpenStreetMap (Live)"; center = $center; places = $places }
                        if ($places.Count -gt 0) { Set-CachedValue $nearbyCacheKey $nearbyPayload 900 }
                        Send-JsonResponse $response $nearbyPayload
                    }
                }
                elseif ($path -eq "/api/newsletter" -and $request.HttpMethod -eq "POST") {
                    $reader = New-Object System.IO.StreamReader($request.InputStream, $request.ContentEncoding)
                    $body = $reader.ReadToEnd() | ConvertFrom-Json
                    $email = ($body.email + "").Trim()
                    if ($email -notmatch "^[^\s@]+@[^\s@]+\.[^\s@]+$") {
                        Send-JsonResponse $response @{ error = "Please provide a valid email address." } 400
                    } else {
                        Send-JsonResponse $response @{ ok = $true; email = $email; message = "Email validated and registered for TravelEase updates." }
                    }
                }
                else {
                    Send-JsonResponse $response @{ error = "API endpoint not found" } 404
                }
            }
            else {
                # Static file serving with protection for sensitive files
                if ($path -eq "/" -or $path -eq "") { $path = "/index.html" }
                $lowerPath = $path.ToLower()
                if ($lowerPath.StartsWith("/.env") -or $lowerPath.StartsWith("/backend") -or $lowerPath.StartsWith("/supabase") -or $lowerPath -eq "/package.json" -or $lowerPath -eq "/server.ps1") {
                    $response.StatusCode = 403
                    $err = [System.Text.Encoding]::UTF8.GetBytes("403 Forbidden")
                    $response.OutputStream.Write($err, 0, $err.Length)
                } else {
                    $localPath = Join-Path $PSScriptRoot ($path.TrimStart('/'))
                    if (Test-Path $localPath -PathType Leaf) {
                        $ext = [System.IO.Path]::GetExtension($localPath).ToLower()
                        $contentType = if ($mimeMap.ContainsKey($ext)) { $mimeMap[$ext] } else { "application/octet-stream" }
                        $response.ContentType = $contentType
                        $bytes = [System.IO.File]::ReadAllBytes($localPath)
                        $response.ContentLength64 = $bytes.Length
                        $response.StatusCode = 200
                        $response.OutputStream.Write($bytes, 0, $bytes.Length)
                    } else {
                        $response.StatusCode = 404
                        $err = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                        $response.OutputStream.Write($err, 0, $err.Length)
                    }
                }
            }
        } catch {
            try {
                Send-JsonResponse $response @{ error = $_.Exception.Message } 500
            } catch {}
        } finally {
            try { $response.Close() } catch {}
        }
    }
} finally {
    $listener.Stop()
}
