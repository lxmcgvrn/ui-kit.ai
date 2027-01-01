import { RuleTester } from "eslint";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { parser } from "typescript-eslint";
import { describe, test } from "vitest";

import { createOneCssFile } from "./one-css-file.mjs";

RuleTester.describe = describe;
RuleTester.it = test;

const tester = new RuleTester({
  languageOptions: {
    parser,
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
});

const folder = mkdtempSync(path.join(tmpdir(), "one-css-file-"));
writeFileSync(path.join(folder, "button.css"), "");
writeFileSync(path.join(folder, "list.css"), "");

tester.run("one-css-file", createOneCssFile(folder) as never, {
  invalid: [
    {
      code: '<div className="button list__item--tree" />',
      errors: [{ messageId: "files" }],
      name: "bans classes from two files",
    },
    {
      code: 'import { listStyles } from "./styles/list"; <div className={merge([listStyles(), "button"])} />',
      errors: [{ messageId: "files" }],
      name: "finds the file of styles that are imported",
    },
    {
      code: 'import { listStyles } from "./styles/list"; const styles = tv({ base: "button", extend: listStyles }); <div className={styles()} />',
      errors: [{ messageId: "files" }],
      name: "finds the files of a variable",
    },
    {
      code: 'import { Button } from "../button/button"; <Button className={merge("list__button", className)} />',
      errors: [{ messageId: "component" }],
      name: "bans giving a component a class from another's file",
    },
  ],
  valid: [
    {
      code: '<div className={merge("list list--grid", isTree && "list__item", "flex")} />',
      name: "allows classes from one file, and utilities",
    },
    {
      code: 'import { Button } from "../button/button"; <Button className={merge("button--field", className)} />',
      name: "allows giving a component a class from its own file",
    },
    {
      code: 'import { Icon } from "icons"; <Icon className="list__icon" />',
      name: "allows giving a package's component a class",
    },
    {
      code: 'const Part = () => <div className={part(Part)}>{"button"}</div>; <div className={merge("list", part(Part))} />',
      name: "reads a component that uses itself",
    },
    {
      code: '<div className={merge("list", props.button, { button: 1 })} />',
      name: "doesn't mistake a property's name for a class",
    },
  ],
});
