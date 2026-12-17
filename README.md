# Markdown Bullet Changer

<img src="./icon.png" width="96" height="96" alt="Markdown Bullet Changer icon">

A VS Code extension that switches Markdown list bullets between `*` and `-` while preserving indentation and item content.

## Install from a VSIX

Requires VS Code 1.92.0 or later.

1. Open this repository's **Releases** page and download `md-bullet-changer-<version>.vsix` from the release's **Assets**.
2. In VS Code, open the **Extensions** view and select **Install from VSIX…** from the `…` menu in the upper right.
3. Select the downloaded `.vsix` file.

If the `code` command is available, you can also install the extension from the directory containing the downloaded file. Use the filename for the version you downloaded. [VS Code installation guide](https://code.visualstudio.com/docs/configure/extensions/extension-marketplace#_install-from-a-vsix)

```sh
code --install-extension ./md-bullet-changer-0.0.1.vsix
```

## Usage

Open a Markdown file. To convert only part of the document, select the lines you want to change and include their bullet markers in the selection. If the selection is empty, the command applies to the whole document.

Open the Command Palette (`Cmd+Shift+P` on macOS or `Ctrl+Shift+P` on Windows and Linux) and run one of these commands.

- `Markdown: Convert bullet markers * -> -` converts asterisks to hyphens.
- `Markdown: Convert bullet markers - -> *` converts hyphens to asterisks.

### Example

Run `Markdown: Convert bullet markers * -> -` on this list.

```markdown
* Organize the documentation
    * Check the installation instructions
* Draft the **release**
```

The command changes the bullets to hyphens.

```markdown
- Organize the documentation
    - Check the installation instructions
- Draft the **release**
```

Run `Markdown: Convert bullet markers - -> *` on the same list to switch back to asterisks. The same conversion rules apply to bullet markers at the start of lines inside fenced code blocks.

## Build from source

With Node.js and npm installed, run these commands from the repository root.

```sh
npm ci
npm run build:vsix
```

The build creates `dist/md-bullet-changer-<version>.vsix`, using the version from `package.json`. Run `npm test` to run the unit tests.
