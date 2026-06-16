$ErrorActionPreference = "Stop"

$node = "C:\Users\Gorda\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if (!(Test-Path $node)) {
  $node = "node"
}

if (!$env:PORT) {
  $env:PORT = "4173"
}

& $node "$PSScriptRoot\server.js"
