# Installation

Getting started takes two steps: install the package, then import its styles in your CSS file.

## Install the package

Install the package from your command line, with npm or the package manager you use:

```shell
npm i @ui-kit.ai/components
```

## Configure Tailwind CSS

The library needs Tailwind CSS 4.3.0 or later. If you don't have it installed yet, follow the [Tailwind CSS installation guide](https://tailwindcss.com/docs/installation) first, then come back to this page to add the library's own styles.

Then add these lines to the CSS file that imports Tailwind. The first may already be there:

```css
@import "tailwindcss";
@import "../node_modules/@ui-kit.ai/components/dist/style.css";

@source "../node_modules/@ui-kit.ai/components/dist";
```
