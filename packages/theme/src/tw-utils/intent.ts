import { genVarName } from "../css-vars";
import { Color, Intent } from "../types";

export function genIntentUtils(): string {
  return Object.values(Intent)
    .filter((intent) => intent !== Intent.DEFAULT)
    .map((intent) => {
      // `:where`, so that an accent background on the same element keeps its own text and tints
      return `@utility intent-${intent} {\n\t:where(&) {\n${getStyles(intent)}\n\t}\n}`;
    })
    .join("\n");
}

function getMap(intent: Intent) {
  return Object.fromEntries(
    Object.values(Color).map((color) => [
      genVarName(Intent.DEFAULT, color),
      genVarName(intent, color),
    ]),
  );
}

function getStyles(intent: Intent): string {
  return Object.entries(getMap(intent))
    .map(([from, to]) => {
      return `\t\t${from}: var(${to});`;
    })
    .join("\n");
}
