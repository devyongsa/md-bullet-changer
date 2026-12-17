import * as vscode from "vscode";
import { convertBullets, type BulletMode } from "./bulletConverter";

function applyConversion(mode: BulletMode): void {
  const editor = vscode.window.activeTextEditor;

  if (!editor) {
    vscode.window.showErrorMessage("No active editor found.");
    return;
  }

  const document = editor.document;
  const selection = editor.selection;
  const originalText = selection.isEmpty
    ? document.getText()
    : document.getText(selection);
  const convertedText = convertBullets(originalText, mode);

  if (convertedText === originalText) {
    return;
  }

  void editor.edit((editBuilder) => {
    if (selection.isEmpty) {
      const fullRange = new vscode.Range(
        new vscode.Position(0, 0),
        document.positionAt(document.getText().length),
      );
      editBuilder.replace(fullRange, convertedText);
    } else {
      editBuilder.replace(selection, convertedText);
    }
  });
}

export function activate(context: vscode.ExtensionContext): void {
  const dashCommand = vscode.commands.registerCommand(
    "md-bullet-changer.convertToDash",
    () => {
      applyConversion("asterisk-to-dash");
    },
  );

  const asteriskCommand = vscode.commands.registerCommand(
    "md-bullet-changer.convertToAsterisk",
    () => {
      applyConversion("dash-to-asterisk");
    },
  );

  context.subscriptions.push(dashCommand, asteriskCommand);
}

export function deactivate(): void {
  // no-op
}
