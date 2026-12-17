# Markdown Bullet Changer

<img src="./icon.png" width="96" height="96" alt="Markdown Bullet Changer icon">

A VS Code extension that switches Markdown list bullets between `*` and `-` while preserving indentation and item content.

## Usage

1. Open a Markdown file.
2. Select the complete list lines you want to change, including their bullet markers. Leave the selection empty to convert the whole document.
3. Open the Command Palette (`Cmd+Shift+P` on macOS or `Ctrl+Shift+P` on Windows and Linux) and run the command for the direction you want.

- `Markdown: Convert bullet markers * -> -` converts asterisks to hyphens.
- `Markdown: Convert bullet markers - -> *` converts hyphens to asterisks.

### Example

Run `Markdown: Convert bullet markers * -> -` on this list.

```markdown
* Organize the documentation
    * Check the links
* Draft the **release notes**
```

The command changes the bullets to hyphens.

```markdown
- Organize the documentation
    - Check the links
- Draft the **release notes**
```

Run `Markdown: Convert bullet markers - -> *` on the same list to switch back to asterisks. The converter matches line-leading bullets followed by whitespace, including inside fenced code blocks.

## License

MIT
