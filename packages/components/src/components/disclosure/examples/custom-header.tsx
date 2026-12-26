"use client";

import { IconMinus, IconPlus } from "@tabler/icons-react";
import {
  AnimatedIcon,
  Button,
  Card,
  CardHeader,
  CardTitle,
  Disclosure,
  DisclosurePanel,
} from "@ui-kit.ai/components";

export default function DisclosureCustomHeader() {
  return (
    <div className="w-full max-w-sm" data-example-layout>
      <Card>
        <Disclosure defaultExpanded>
          {({ isExpanded }) => (
            <>
              <CardHeader>
                <CardTitle>What you need</CardTitle>
                <Button
                  aria-label="What you need"
                  isIcon
                  slot="trigger"
                  variant="tertiary"
                >
                  <AnimatedIcon>
                    {isExpanded ? <IconMinus /> : <IconPlus />}
                  </AnimatedIcon>
                </Button>
              </CardHeader>
              <DisclosurePanel className="px-4">
                <p className="pb-2">
                  React 19 or later, and Tailwind CSS 4. Add the theme to your
                  stylesheet, and every component uses it.
                </p>
              </DisclosurePanel>
            </>
          )}
        </Disclosure>
      </Card>
    </div>
  );
}
