import { CodeInline, Link } from "@ui-kit.ai/components";

const MDN = "https://developer.mozilla.org/en-US/docs/Web";

/**
 * Says which props a component takes besides its own, as `getComponent` reads
 * them, and so whether its table lists them all.
 */
export function ElementProps({
  element,
  hasTable,
}: {
  element: string;
  /** Whether the component has props of its own, in a table below. */
  hasTable: boolean;
}) {
  if (element === "react-aria") {
    return (
      <>
        Takes only {hasTable && "these props, "}
        <CodeInline>data-*</CodeInline>, <CodeInline>dir</CodeInline>,{" "}
        <CodeInline>hidden</CodeInline>, <CodeInline>inert</CodeInline>,{" "}
        <CodeInline>lang</CodeInline>, <CodeInline>translate</CodeInline>, and
        pointer, touch, scroll and animation events. TypeScript rejects any
        other attribute of its element, such as <CodeInline>title</CodeInline>.
      </>
    );
  }

  const { href, name } = getReference(element);

  return (
    <>
      Takes any prop {element === "any" ? "common to" : "of"}{" "}
      <Link className="underline" href={href} target="_blank">
        {name}
      </Link>
      , such as{" "}
      {hasTable ? (
        <>
          <CodeInline>role</CodeInline> or <CodeInline>onClick</CodeInline>, and
          these of its own:
        </>
      ) : (
        <>
          <CodeInline>className</CodeInline>, <CodeInline>role</CodeInline>,{" "}
          <CodeInline>tabIndex</CodeInline> or <CodeInline>onClick</CodeInline>.
        </>
      )}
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
