import type { OptionsSchema } from "@ui-kit.ai/components";

import { IconSearch } from "@tabler/icons-react";
import {
  Autocomplete,
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogModal,
  DialogModalOverlay,
  DialogTrigger,
  EmptyState,
  Input,
  Kbd,
  Menu,
  SearchField,
  useKbd,
} from "@ui-kit.ai/components";
import { useRef, useState } from "react";
import { tv } from "tailwind-variants";

import { GUIDES } from "../lib/guides";
import { usePages } from "./providers/pages-provider";

const iconFrameStyles = tv({
  base: [
    "bg-tint-hi-contrast size-8 rounded-sm text-base",
    "flex items-center justify-center",
  ],
});

export function DocsSearchDialog() {
  const items: OptionsSchema<"listbox">[] = [
    ...GUIDES,
    ...usePages().map(({ descriptionText, href, title }) => ({
      description: descriptionText,
      href,
      icon: "❖",
      title,
    })),
  ].map(({ description, href, icon, title }) => ({
    description,
    href,
    icon: <div className={iconFrameStyles()}>{icon}</div>,
    id: title,
    textValue: title,
  }));
  const [isOpen, setIsOpen] = useState(false);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
  };

  useKbd([["Mod+K", () => setIsOpen((prev) => !prev)]], {
    disableTextInputs: false,
  });

  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={handleOpenChange}>
      <Button
        aria-label="Search"
        className="justify-between rounded-full px-2 text-xs shadow-none"
        ref={searchButtonRef}
        variant="secondary"
      >
        <IconSearch className="text-lo-contrast" />
        <span className="text-lo-contrast shrink-0">⌘K</span>
      </Button>
      {/* ⌘K opens it from anywhere, so focus would return to the last link clicked. */}
      <DialogModalOverlay restoreFocus={searchButtonRef}>
        <DialogModal>
          <Dialog className="w-full md:h-[50vh]!" width="md">
            <Autocomplete>
              <DialogHeader className="border-lo-contrast border-b py-2 pr-4 pl-2">
                <SearchField aria-label="Search..." autoFocus>
                  <Input
                    className="focus-visible:outline-0"
                    icon={<IconSearch />}
                    isBorderless
                    placeholder="Search..."
                  />
                </SearchField>
                <Kbd>Esc</Kbd>
              </DialogHeader>
              <DialogContent className="grid p-1!">
                <Menu
                  items={items}
                  renderEmptyState={() => (
                    <div className="flex h-full items-center">
                      <EmptyState
                        body="Try searching for something else."
                        className=""
                        icon={<IconSearch />}
                        title="No results found"
                      />
                    </div>
                  )}
                />
              </DialogContent>
              <DialogFooter className="justify-start">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Kbd>↑</Kbd>
                    <Kbd>↓</Kbd>
                  </div>
                  <span className="text-xs">Navigate</span>
                </div>
                <div className="flex items-center gap-2">
                  <Kbd>↵</Kbd>
                  <span className="text-xs">Open</span>
                </div>
              </DialogFooter>
            </Autocomplete>
          </Dialog>
        </DialogModal>
      </DialogModalOverlay>
    </DialogTrigger>
  );
}
