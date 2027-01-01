import {
  Disclosure,
  DisclosureButton,
  DisclosureGroup,
  DisclosurePanel,
} from "@ui-kit.ai/components";

export default function DisclosureGroupAllowsMultipleExpanded() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <DisclosureGroup
        allowsMultipleExpanded
        defaultExpandedKeys={["react", "tailwind"]}
      >
        <Disclosure id="react">
          <DisclosureButton>
            Which versions of React does it support?
          </DisclosureButton>
          <DisclosurePanel>
            React 19 and later. Components take their ref as an ordinary prop,
            with no forwardRef around them.
          </DisclosurePanel>
        </Disclosure>
        <Disclosure id="tailwind">
          <DisclosureButton>Do I need Tailwind CSS?</DisclosureButton>
          <DisclosurePanel>
            Yes, version 4. Each component is styled with its classes, and takes
            your own in className.
          </DisclosurePanel>
        </Disclosure>
        <Disclosure id="theme">
          <DisclosureButton>Can I change the colors?</DisclosureButton>
          <DisclosurePanel>
            Yes. They all come from the theme, as CSS variables with a value for
            light and one for dark.
          </DisclosurePanel>
        </Disclosure>
      </DisclosureGroup>
    </div>
  );
}
