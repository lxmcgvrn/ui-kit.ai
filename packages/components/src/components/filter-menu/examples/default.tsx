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
  const [filters, setFilters] = useState<FilterMenuGroupValue>({
    label: ["feature"],
    status: ["open"],
  });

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
          id="label"
          items={[
            { id: "bug", textValue: "Bug" },
            { id: "docs", textValue: "Docs" },
            { id: "feature", textValue: "Feature" },
          ]}
        >
          Label
        </FilterMenu>
      </FilterMenuGroup>
    </div>
  );
}
