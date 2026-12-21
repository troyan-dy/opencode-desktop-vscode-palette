const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const Module = require("node:module");
const path = require("node:path");

const rootDir = path.resolve(__dirname, "..");
const pluginPath = path.join(rootDir, "gui-experimental.cjs");

function loadPluginWithMockGui() {
  const StyleToken = Symbol("Style");
  let definedSpec = null;

  const mockGui = {
    Style: StyleToken,
    Plugin: {
      define(spec) {
        definedSpec = spec;
        return { __defined: true, spec };
      },
    },
  };

  const originalLoad = Module._load;
  delete require.cache[pluginPath];
  Module._load = function (request, parent, isMain) {
    if (request === "@opencode/plugin/gui") {
      return mockGui;
    }
    return originalLoad.apply(this, arguments);
  };

  try {
    const exported = require(pluginPath);
    return { exported, definedSpec, StyleToken };
  } finally {
    Module._load = originalLoad;
  }
}

test("plugin registers scoped One Dark Pro dark CSS", () => {
  const { exported, definedSpec, StyleToken } = loadPluginWithMockGui();

  assert.ok(exported.default, "exports.default should be defined");
  assert.equal(typeof definedSpec?.setup, "function", "setup should be a function");

  const registered = [];
  definedSpec.setup({
    add(type, payload) {
      registered.push({ type, payload });
    },
  });

  assert.equal(registered.length, 1, "should register exactly one Style entry");
  assert.equal(registered[0].type, StyleToken);

  const css = registered[0].payload;
  assert.equal(typeof css, "string");
  assert.ok(
    css.includes(':root[data-theme="onedarkpro"][data-color-scheme="dark"]'),
    "CSS must be scoped to One Dark Pro dark theme"
  );

  let depth = 0;
  for (const ch of css) {
    if (ch === "{") depth++;
    if (ch === "}") depth--;
    assert.ok(depth >= 0, "CSS closing brace without matching opening brace");
  }
  assert.equal(depth, 0, "CSS braces must be balanced");

  const hexMatches = css.match(/#[0-9a-fA-F]+/g) || [];
  assert.ok(hexMatches.length > 0, "CSS should define hex colors");
  for (const hex of hexMatches) {
    assert.match(hex, /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/);
  }
});

test("third-party One Dark Pro license file is present", () => {
  const licensePath = path.join(rootDir, "third-party", "One-Dark-Pro-LICENSE.txt");
  assert.ok(fs.existsSync(licensePath), "third-party/One-Dark-Pro-LICENSE.txt must exist");
});
