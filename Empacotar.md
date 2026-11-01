## Empacotar em VSIX

Com Node.js e npm disponiveis:

```powershell
npm install -g @vscode/vsce
vsce package
```

Depois instale o arquivo `.vsix` pelo menu de Extensoes do VS Code.

### Empacotar usando Node.js no Docker

Se nao quiser instalar Node.js na maquina, instale e inicie o Docker Desktop e execute este comando na pasta do projeto:

```powershell
docker run --rm `
  -v "$($PWD.Path):/workspace" `
  -w /workspace `
  node:22-bookworm-slim `
  npx --yes @vscode/vsce package
```

O Docker inicia um container temporario com Node.js, executa o empacotador e o remove ao terminar. O arquivo `.vsix` gerado fica na pasta do projeto, pois ela esta montada em `/workspace`. Esta extensao roda no host do VS Code; o Docker e usado somente para empacota-la.
