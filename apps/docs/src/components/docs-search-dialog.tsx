import type { OptionsSchema } from "@ui-kit.ai/components";

import { IconSearch } from "@tabler/icons-react";
import {
  Autocomplete,
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogModal,
  DialogModalOverlay,
  DialogTrigger,
  EmptyState,
  Input,
  Menu,
  SearchField,
  useKbd,
} from "@ui-kit.ai/components";
import { useState } from "react";

import { usePages } from "./providers/pages-provider";

export function DocsSearchDialog() {
  const items: OptionsSchema<"listbox">[] = usePages().map((page) => ({
    className: "mb-2",
    description: page.descriptionText,
    href: page.href,
    id: page.title,
    textValue: page.title,
  }));
  const [isOpen, setIsOpen] = useState(false);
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
        variant="secondary"
      >
        <IconSearch className="text-lo-contrast" />
        <span className="text-lo-contrast shrink-0">⌘K</span>
      </Button>
      <DialogModalOverlay>
        <DialogModal>
          <Dialog className="w-full md:h-[50vh]!" width="md">
            <Autocomplete>
              <DialogHeader className="border-lo-contrast border-b p-2">
                <SearchField aria-label="Search..." autoFocus>
                  <Input
                    icon={<IconSearch />}
                    isBorderless
                    placeholder="Search..."
                  />
                </SearchField>
              </DialogHeader>
              <DialogContent className="p-2">
                <Menu
                  items={items}
                  renderEmptyState={() => (
                    <div className="flex h-dvh items-center justify-between md:h-[calc(50vh-4rem)]">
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
            </Autocomplete>
          </Dialog>
        </DialogModal>
      </DialogModalOverlay>
    </DialogTrigger>
  );
}
