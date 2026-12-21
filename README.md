# opencode-desktop-vscode-palette

One Dark Pro colors for the OpenCode Desktop dark theme.

## Установка через агента

Скопируйте в чат агента:

```text
Установи https://github.com/troyan-dy/opencode-desktop-vscode-palette для OpenCode Desktop по инструкции в README. Подключи плагин глобально, сохрани текущие настройки и не дублируй запись, если он уже подключён.
```

Из терминала ту же задачу можно передать агенту OpenCode:

```sh
opencode run "Установи https://github.com/troyan-dy/opencode-desktop-vscode-palette для OpenCode Desktop по инструкции в README. Подключи плагин глобально, сохрани текущие настройки и не дублируй запись, если он уже подключён."
```

---

## Install in OpenCode Desktop

From the global OpenCode configuration directory (normally `~/.config/opencode`), run:

```sh
git clone https://github.com/troyan-dy/opencode-desktop-vscode-palette.git local-themes/vscode-palette
```

Add the following entry to the existing `plugins` array in your global `opencode.jsonc`:

```jsonc
{
  "plugins": [
    "./local-themes/vscode-palette"
  ]
}
```

## Usage

Select the **One Dark Pro** theme and dark color mode in OpenCode Desktop. The palette is scoped to that combination. Colors are based on [One Dark Pro](https://github.com/Binaryify/OneDark-Pro); its license is in [`third-party/One-Dark-Pro-LICENSE.txt`](third-party/One-Dark-Pro-LICENSE.txt).

This plugin uses the [experimental OpenCode Desktop GUI plugin API](https://opencode.ai/docs/build/plugins/gui).

## Verification

```sh
node --check gui-experimental.cjs
node --test
```
