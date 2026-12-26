"use client";

import type { ReactNode } from "react";

import {
  NavigationTree,
  NavigationTreeHeader,
  NavigationTreeItem,
  NavigationTreeItemContent,
  NavigationTreeItemLink,
  NavigationTreeSection,
} from "@ui-kit.ai/components";
import { usePathname } from "next/navigation";

import { GUIDES } from "../lib/guides";
import { usePages } from "./providers/pages-provider";
import { Sidebar } from "./sidebar";

/** Links to every page of the docs. */
export function SideNav() {
  return (
    <Sidebar aria-label="Docs" className="hidden px-2.5 md:block">
      <NavigationTree aria-label="Pages" selectedRoute={usePathname()}>
        <NavigationTreeSection>
          <NavigationTreeHeader>Getting started</NavigationTreeHeader>
          {GUIDES.map(renderPage)}
        </NavigationTreeSection>
        <NavigationTreeSection>
          <NavigationTreeHeader>Components</NavigationTreeHeader>
          {usePages().map(renderPage)}
        </NavigationTreeSection>
      </NavigationTree>
    </Sidebar>
  );
}

function renderPage({
  href,
  icon,
  title,
}: {
  href: string;
  icon?: ReactNode;
  title: string;
}) {
  return (
    <NavigationTreeItem href={href} key={href} textValue={title}>
      <NavigationTreeItemContent>
        {icon}
        <NavigationTreeItemLink>{title}</NavigationTreeItemLink>
      </NavigationTreeItemContent>
    </NavigationTreeItem>
  );
}
