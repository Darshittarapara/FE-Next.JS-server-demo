'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

export default function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [status, setStatus] = useState(searchParams.get('status') || '');

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      updateFilters(search, status);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [search, status]);

  const updateFilters = (newSearch, newStatus) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));

    if (newSearch) {
      current.set('search', newSearch);
    } else {
      current.delete('search');
    }

    if (newStatus) {
      current.set('status', newStatus);
    } else {
      current.delete('status');
    }

    const searchStr = current.toString();
    const query = searchStr ? `?${searchStr}` : '';

    router.push(`${pathname}${query}`);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <input
        type="text"
        placeholder="Search todos..."
        className="input input-bordered w-full sm:max-w-xs"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select
        className="select select-bordered w-full sm:max-w-xs"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">All Statuses</option>
        <option value="completed">Completed</option>
        <option value="incomplete">Incomplete</option>
      </select>
    </div>
  );
}
