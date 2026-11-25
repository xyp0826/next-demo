'use client';

import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react';
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid';

import { RANGE_OPTIONS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import type { RangeKey } from '@/types';

export interface RangeSelectProps {
  value: RangeKey;
  onChange: (value: RangeKey) => void;
  className?: string;
}

export function RangeSelect({ value, onChange, className }: RangeSelectProps) {
  const selected = RANGE_OPTIONS.find((option) => option.value === value) ?? RANGE_OPTIONS[0];

  return (
    <Listbox value={value} onChange={onChange}>
      <div className={cn('relative', className)}>
        <ListboxButton className="flex h-9 w-32 items-center justify-between rounded-lg bg-white px-3 text-sm text-slate-700 shadow-sm ring-1 ring-inset ring-slate-300 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
          <span className="truncate">{selected.label}</span>
          <ChevronUpDownIcon className="h-4 w-4 text-slate-400" aria-hidden="true" />
        </ListboxButton>

        <ListboxOptions
          transition
          className="absolute right-0 z-20 mt-1 w-32 origin-top-right overflow-hidden rounded-lg bg-white p-1 shadow-lg ring-1 ring-slate-900/10 transition duration-150 ease-out focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0"
        >
          {RANGE_OPTIONS.map((option) => (
            <ListboxOption
              key={option.value}
              value={option.value}
              className="group flex cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-sm text-slate-700 data-[focus]:bg-brand-50 data-[focus]:text-brand-700"
            >
              <span>{option.label}</span>
              <CheckIcon
                className="hidden h-4 w-4 text-brand-600 group-data-[selected]:block"
                aria-hidden="true"
              />
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  );
}
