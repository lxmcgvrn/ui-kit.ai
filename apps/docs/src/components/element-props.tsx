import { CodeInline, Link } from "@ui-kit.ai/components";

const MDN = "https://developer.mozilla.org/en-US/docs/Web";

/** Says which of its element's props a component takes, as `getComponent` reads them. */
export function ElementProps({
  element,
  hasTable,
}: {
  element: string;
  /** Whether the component has props of its own, in a table above. */
  hasTable: boolean;
}) {
  if (element === "react-aria") {
    return (
      <>
        {hasTable ? "Also takes" : "Takes"} <CodeInline>dir</CodeInline>,{" "}
        <CodeInline>hidden</CodeInline>, <CodeInline>inert</CodeInline>,{" "}
        <CodeInline>lang</CodeInline>, <CodeInline>translate</CodeInline>,{" "}
        <CodeInline>data-*</CodeInline> and events such as{" "}
        <CodeInline>onScroll</CodeInline>.
      </>
    );
  }

  const { href, name } = getReference(element);

  return (
    <>
      {hasTable ? "Also takes any other prop" : "Takes any prop"}{" "}
      {element === "any" ? "common to" : "of"}{" "}
      <Link className="underline" href={href} target="_blank">
        {name}
      </Link>
      , such as{" "}
      {!hasTable && (
        <>
          <CodeInline>className</CodeInline>,{" "}
        </>
      )}
      <CodeInline>role</CodeInline>, <CodeInline>tabIndex</CodeInline> or{" "}
      <CodeInline>onClick</CodeInline>.
    </>
  );
}

/** An element's name, and the page that lists its attributes. */
function getReference(element: string) {
  switch (element) {
    case "any":
      return {
        href: `${MDN}/HTML/Reference/Global_attributes`,
        name: "all elements",
      };
    case "heading":
      return {
        href: `${MDN}/HTML/Reference/Elements/Heading_Elements`,
        name: "any heading element",
      };
    default:
      return {
        href:
          element === "svg"
            ? `${MDN}/SVG/Reference/Element/svg`
            : `${MDN}/HTML/Reference/Elements/${element}`,
        name: (
          <>
            the <CodeInline>{`<${element}>`}</CodeInline> element
          </>
        ),
      };
  }
}
