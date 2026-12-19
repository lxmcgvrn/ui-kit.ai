import elements from "./elements.json";

const MDN = "https://developer.mozilla.org/en-US/docs/Web";

/** MDN's list of the attributes that every element takes. */
export const GLOBAL_ATTRIBUTES = `${MDN}/HTML/Reference/Global_attributes`;

/** The element that a component passes its props on to, such as `<nav>`, and its page on MDN. */
export function getElement(component: string) {
  const element = new Map(Object.entries(elements)).get(component);
  if (element == null)
    throw new Error(`${component} has no element in elements.json`);

  // Which heading depends on its `level`.
  if (/^h[1-6]$/.test(element)) {
    return {
      href: `${MDN}/HTML/Reference/Elements/Heading_Elements`,
      name: "heading",
    };
  }

  const reference =
    element === "svg" ? "SVG/Reference/Element" : "HTML/Reference/Elements";
  return { href: `${MDN}/${reference}/${element}`, name: `<${element}>` };
}
