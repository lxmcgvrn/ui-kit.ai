"use client";

import {
  FilterMenu,
  FilterMenuGroup,
  type FilterMenuGroupValue,
} from "@ui-kit.ai/components";
import { useState } from "react";

export default function FilterMenuSingleValue() {
  const [filters, setFilters] = useState<FilterMenuGroupValue>({
    updated: ["week"],
  });

  return (
    <div className="w-full max-w-sm" data-example-layout>
      <FilterMenuGroup onChange={setFilters} value={filters}>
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
