import { RuleTester } from "eslint";
import { parser } from "typescript-eslint";
import { describe, test } from "vitest";

import { transition } from "./transition.mjs";

RuleTester.describe = describe;
RuleTester.it = test;

const tester = new RuleTester({ languageOptions: { parser } });

const errors = [{ messageId: "missing" }];

tester.run("transition", transition as never, {
  invalid: [
    {
      code: `tv({ base: ["flex", "transition-colors"] })`,
      errors,
      name: "adds a duration and an easing",
      output: `tv({ base: ["flex", "transition-colors duration-150 ease-out"] })`,
    },
    {
      code: `tv({ base: ["transition-opacity", "duration-300"] })`,
      errors,
      name: "adds only what's missing from the whole list",
      output: `tv({ base: ["transition-opacity ease-out", "duration-300"] })`,
    },
    ...["transition-transform", "transition-[opacity,translate]"].map(
      (name) => ({
        code: `tv({ base: "${name} duration-150 ease-in" })`,
        errors,
        name: `puts what moves on the GPU, as in ${name}`,
        output: `tv({ base: "${name} duration-150 ease-in transform-gpu" })`,
      }),
    ),
    {
      code: `tv({ base: ["transition-colors duration-150 ease-out", "before:motion-safe:transition-colors"] })`,
      errors,
      name: "adds them for the transition's own variants",
      output: `tv({ base: ["transition-colors duration-150 ease-out", "before:motion-safe:transition-colors before:duration-150 before:ease-out"] })`,
    },
    {
      code: `<p className="transition-colors" />`,
      errors,
      languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
      name: "checks a plain className",
      output: `<p className="transition-colors duration-150 ease-out" />`,
    },
  ],
  valid: [
    {
      code: `const message = "Use transition-colors here"`,
      name: "leaves text that isn't classes alone",
    },
    {
      code: `tv({ base: ["transform-gpu", "transition-transform duration-450 ease-in"] })`,
      name: "allows a transition that has them all",
    },
    {
      code: `tv({ base: "transition-none" })`,
      name: "allows turning a transition off",
    },
    {
      code: `tv({ base: ["transition-[color,opacity] duration-150 ease-out"] })`,
      name: "needs no GPU for what stays in place",
    },
  ],
});
