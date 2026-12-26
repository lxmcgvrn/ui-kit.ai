import { IconBook, IconDownload, IconPalette } from "@tabler/icons-react";

import { hrefs } from "./hrefs";

export const introduction = {
  description:
    "What @ui-kit.ai is, what it focuses on, and how it differs from other UI libraries.",
  href: hrefs.docs.getting_started.introduction,
  icon: <IconBook />,
  title: "Introduction",
};

export const installation = {
  description: "Install @ui-kit.ai/components and set it up with Tailwind CSS.",
  href: hrefs.docs.getting_started.installation,
  icon: <IconDownload />,
  title: "Installation",
};

export const theme = {
  description:
    "How the ui-kit.ai theme works: its colors, its design tokens and the intent API.",
  href: hrefs.docs.getting_started.theme,
  icon: <IconPalette />,
  title: "Theme",
};

/** The pages that get people started, in the order the docs list them. */
export const GUIDES = [introduction, installation, theme];
