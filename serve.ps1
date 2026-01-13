param(
  [int]$Port = 8000
)
$root = (Get-Location).Path
$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)
try {
  $listener.Start()
  Write-Output "Serving $prefix from $root"
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    Start-Job -ArgumentList $ctx,$root -ScriptBlock {
      param($ctx, $root)
      try {
        $req = $ctx.Request
        $resp = $ctx.Response
        $path = [System.Web.HttpUtility]::UrlDecode($req.Url.AbsolutePath.TrimStart('/'))
        if ($path -eq '') { $path = 'index.html' }
        $file = Join-Path $root $path
        if (-not (Test-Path $file)) {
          $resp.StatusCode = 404
          $buffer = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
          $resp.ContentLength64 = $buffer.Length
          $resp.OutputStream.Write($buffer,0,$buffer.Length)
          $resp.Close()
          return
        }
        $bytes = [System.IO.File]::ReadAllBytes($file)
        $resp.ContentLength64 = $bytes.Length
        switch ([System.IO.Path]::GetExtension($file).ToLower()) {
          '.html' { $resp.ContentType = 'text/html' }
          '.css' { $resp.ContentType = 'text/css' }
          '.js' { $resp.ContentType = 'application/javascript' }
          '.png' { $resp.ContentType = 'image/png' }
          '.jpg' { $resp.ContentType = 'image/jpeg' }
          '.jpeg' { $resp.ContentType = 'image/jpeg' }
          '.svg' { $resp.ContentType = 'image/svg+xml' }
          default { $resp.ContentType = 'application/octet-stream' }
        }
        $resp.OutputStream.Write($bytes,0,$bytes.Length)
        $resp.OutputStream.Close()
      } catch {
      }
    } | Out-Null
  }
} finally {
  if ($listener -and $listener.IsListening) { $listener.Stop(); $listener.Close() }
}
