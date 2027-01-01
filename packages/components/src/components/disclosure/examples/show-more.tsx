"use client";

import { Button, Disclosure, DisclosurePanel } from "@ui-kit.ai/components";

export default function DisclosureShowMore() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Disclosure className="text-lo-contrast text-sm">
        {({ isExpanded }) => (
          <>
            <p>
              ui-kit.ai is a library of React components, built with React Aria,
              styled with Tailwind CSS and easy to restyle.
            </p>
            <DisclosurePanel className="px-0">
              <p className="pt-1">
                Every component works with a keyboard, a screen reader and a
                touch screen, in light mode and in dark mode.
              </p>
            </DisclosurePanel>
            <Button className="mt-2" slot="trigger" variant="secondary">
              {isExpanded ? "Show less" : "Show more"}
            </Button>
          </>
        )}
      </Disclosure>
    </div>
  );
}
