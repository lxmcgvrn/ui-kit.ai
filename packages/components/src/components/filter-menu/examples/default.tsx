"use client";

import {
  IconGitMerge,
  IconGitPullRequest,
  IconGitPullRequestClosed,
} from "@tabler/icons-react";
import {
  FilterMenu,
  FilterMenuGroup,
  type FilterMenuGroupValue,
} from "@ui-kit.ai/components";
import { useState } from "react";

export default function FilterMenuDefault() {
  const [filters, setFilters] = useState<FilterMenuGroupValue>({});

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <FilterMenuGroup onChange={setFilters} value={filters}>
        <FilterMenu
          id="status"
          items={[
            { icon: <IconGitPullRequest />, id: "open", textValue: "Open" },
            { icon: <IconGitMerge />, id: "merged", textValue: "Merged" },
            {
              icon: <IconGitPullRequestClosed />,
              id: "closed",
              textValue: "Closed",
            },
          ]}
        >
          Status
        </FilterMenu>
        <FilterMenu
          id="package"
          items={[
            { id: "components", textValue: "components" },
            { id: "docs", textValue: "docs" },
            { id: "theme", textValue: "theme" },
          ]}
        >
          Package
        </FilterMenu>
      </FilterMenuGroup>
    </div>
  );
}
