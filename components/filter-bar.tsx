"use client"

import { cn } from "@/lib/utils"
import {
  budgetOptions,
  durationOptions,
  travelTypeOptions,
  type Budget,
  type Duration,
  type TravelType,
} from "@/lib/destinations-data"

export interface FilterState {
  budget: Budget
  duration: Duration
  travelType: TravelType
}

interface FilterBarProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
}

interface FilterGroupProps<T extends string> {
  label: string
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
}

function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: FilterGroupProps<T>) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider shrink-0">
        {label}:
      </span>
      <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label={`Filter by ${label}`}>
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            aria-pressed={value === opt.value}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-200",
              value === opt.value
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  return (
    <section
      aria-label="Filter destinations"
      className="sticky top-[72px] z-40 bg-background/95 backdrop-blur-md border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 overflow-x-auto pb-1 sm:pb-0">
          <FilterGroup
            label="Budget"
            options={budgetOptions}
            value={filters.budget}
            onChange={(v) => onChange({ ...filters, budget: v })}
          />
          <div className="hidden sm:block h-5 w-px bg-border shrink-0" aria-hidden="true" />
          <FilterGroup
            label="Duration"
            options={durationOptions}
            value={filters.duration}
            onChange={(v) => onChange({ ...filters, duration: v })}
          />
          <div className="hidden sm:block h-5 w-px bg-border shrink-0" aria-hidden="true" />
          <FilterGroup
            label="Type"
            options={travelTypeOptions}
            value={filters.travelType}
            onChange={(v) => onChange({ ...filters, travelType: v })}
          />
        </div>
      </div>
    </section>
  )
}
