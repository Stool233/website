// TextMate grammars from https://github.com/tlaplus/vscode-tlaplus
// tlaplus.vscode-ide 2026.10.151510, MIT. Keep the upstream files unchanged.
import tla from "./vscode-tlaplus/tlaplus-grammar.json" with { type: "json" };
import pluscal from "./vscode-tlaplus/pluscal-grammar.json" with { type: "json" };
import cfg from "./vscode-tlaplus/cfg-grammar.json" with { type: "json" };

const { module: tlaModule, embedded_operators } = tla.repository;

export const tlaLanguages = [
  {
    ...tla,
    name: "tlaplus",
    aliases: ["tla", "tla+", "TLA", "TLA+"],
    // The upstream entry point requires a MODULE header. The body rules
    // include #module too, so they handle both excerpts and complete files.
    patterns: tlaModule.patterns,
    repository: {
      ...tla.repository,
      embedded_operators: {
        patterns: [
          ...embedded_operators.patterns,
          // Also highlight the ASCII spellings used in copyable examples.
          { name: "keyword.operator.tlaplus", match: String.raw`/\\|\\/|<=>|=>|<=|>=|/=|==?|#` },
        ],
      },
    },
  },
  // TLA+ modules can embed PlusCal algorithms in comments.
  { ...pluscal, name: "pluscal" },
  { ...cfg, name: "tlc" },
];
