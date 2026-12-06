const vscode = require('vscode');

let ruleDecorations = [];
let updateTimer;

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function disposeDecorations() {
  for (const item of ruleDecorations) {
    item.decoration.dispose();
  }
  ruleDecorations = [];
}

function buildRules() {
  disposeDecorations();

  const config = vscode.workspace.getConfiguration('customCodeHighlighter');
  if (!config.get('enabled', true)) return;

  const configuredRules = config.get('rules', []);

  for (const rule of configuredRules) {
    if (!rule || typeof rule.text !== 'string' || rule.text.length === 0) continue;

    try {
      const source = rule.isRegex
        ? rule.text
        : rule.wholeWord
          ? `\\b${escapeRegex(rule.text)}\\b`
          : escapeRegex(rule.text);

      const flags = rule.caseSensitive ? 'g' : 'gi';
      const regex = new RegExp(source, flags);

      const decoration = vscode.window.createTextEditorDecorationType({
        backgroundColor: rule.backgroundColor || 'transparent',
        color: rule.color || '#FFFFFF',
        fontWeight: rule.fontWeight || 'bold',
        fontStyle: rule.fontStyle || 'normal',
        textDecoration: rule.textDecoration || 'none',
        border: rule.border || 'none',
        borderRadius: rule.borderRadius || '3px',
        rangeBehavior: vscode.DecorationRangeBehavior.ClosedClosed
      });

      ruleDecorations.push({
        regex,
        languages: Array.isArray(rule.languages) ? rule.languages : [],
        decoration
      });
    } catch (error) {
      console.error(`Regra invalida do Custom Code Highlighter: ${rule.text}`, error);
    }
  }
}

function updateEditor(editor) {
  if (!editor) return;

  const document = editor.document;
  const text = document.getText();

  for (const item of ruleDecorations) {
    if (item.languages.length > 0 && !item.languages.includes(document.languageId)) {
      editor.setDecorations(item.decoration, []);
      continue;
    }

    const ranges = [];
    item.regex.lastIndex = 0;
    let match;

    while ((match = item.regex.exec(text)) !== null) {
      const matchedText = match[0];
      if (matchedText.length === 0) {
        item.regex.lastIndex += 1;
        continue;
      }

      const start = document.positionAt(match.index);
      const end = document.positionAt(match.index + matchedText.length);
      ranges.push(new vscode.Range(start, end));
    }

    editor.setDecorations(item.decoration, ranges);
  }
}

function scheduleUpdate(editor) {
  clearTimeout(updateTimer);
  updateTimer = setTimeout(() => updateEditor(editor), 100);
}

function refreshAll() {
  buildRules();
  for (const editor of vscode.window.visibleTextEditors) {
    updateEditor(editor);
  }
}

function activate(context) {
  refreshAll();

  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor(editor => updateEditor(editor)),
    vscode.window.onDidChangeVisibleTextEditors(editors => editors.forEach(updateEditor)),
    vscode.workspace.onDidChangeTextDocument(event => {
      for (const editor of vscode.window.visibleTextEditors) {
        if (editor.document === event.document) scheduleUpdate(editor);
      }
    }),
    vscode.workspace.onDidChangeConfiguration(event => {
      if (event.affectsConfiguration('customCodeHighlighter')) refreshAll();
    }),
    { dispose: disposeDecorations }
  );
}

function deactivate() {
  clearTimeout(updateTimer);
  disposeDecorations();
}

module.exports = { activate, deactivate };
