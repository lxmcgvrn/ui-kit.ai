"use client";

import {
  FilterMenu,
  FilterMenuGroup,
  type FilterMenuGroupValue,
} from "@ui-kit.ai/components";
import { useState } from "react";

export default function FilterMenuApplied() {
  const [filters, setFilters] = useState<FilterMenuGroupValue>({
    package: ["components", "docs"],
  });

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <FilterMenuGroup onChange={setFilters} value={filters}>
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
        <FilterMenu
          id="updated"
          items={[
            { id: "day", textValue: "Last 24 hours" },
            { id: "week", textValue: "Last week" },
            { id: "month", textValue: "Last month" },
          ]}
          selectionMode="single"
        >
          Updated
        </FilterMenu>
      </FilterMenuGroup>
    </div>
  );
}
