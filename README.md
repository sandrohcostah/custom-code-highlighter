# Custom Code Highlighter

Extensao do VS Code para destacar palavras, textos e expressoes configuraveis usando fundo, cor da fonte e estilos.

## Testar

1. Abra esta pasta inteira no VS Code.
2. Pressione `F5`.
3. Selecione `Executar Custom Code Highlighter`, se solicitado.
4. Na nova janela, abra um arquivo e configure as regras no `settings.json`.

## Exemplo de configuracao

```json
{
  "customCodeHighlighter.enabled": true,
  "customCodeHighlighter.rules": [
    {
      "text": "import",
      "backgroundColor": "#007ACC",
      "color": "#FFFFFF",
      "fontWeight": "bold",
      "wholeWord": true,
      "caseSensitive": true,
      "languages": ["python"]
    },
    {
      "text": "#.*",
      "backgroundColor": "#007ACC",
      "color": "#FFFFFF",
      "fontWeight": "bold",
      "isRegex": true,
      "caseSensitive": true,
      "languages": ["python"]
    },
    {
      "text": "TODO",
      "backgroundColor": "#FFD700",
      "color": "#000000",
      "wholeWord": true,
      "caseSensitive": false,
      "languages": []
    },
    {
      "text": "LEFT\\s+JOIN",
      "backgroundColor": "#6A1B9A",
      "color": "#FFFFFF",
      "isRegex": true,
      "caseSensitive": false,
      "languages": ["sql"]
    }
  ]
}
```

Uma lista `languages` vazia aplica a regra a todas as linguagens. IDs comuns: `python`, `sql`, `javascript`, `json` e `plaintext`.