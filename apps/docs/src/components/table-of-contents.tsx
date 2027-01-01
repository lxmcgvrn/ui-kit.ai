import { Heading, ListBox } from "@ui-kit.ai/components";

export interface DocsHeading {
  id: string;
  level: number;
  text: string;
}

export function TableOfContents({ headings }: { headings: DocsHeading[] }) {
  if (headings.length === 0) {
    return null;
  }

  return (
    <section className="mb-4">
      <Heading className="mb-2 ml-2 text-sm text-lo-contrast" level={3}>
        On this page
      </Heading>
      <ListBox
        aria-label="On this page"
        items={headings.map(({ id, level, text }) => ({
          children:
            level > 2 ? <span className="pl-2">{text}</span> : undefined,
          href: `#${id}`,
          id,
          textValue: text,
        }))}
        selectionMode="single"
        showCheckmarkOnSelected={false}
      />
    </section>
  );
}
