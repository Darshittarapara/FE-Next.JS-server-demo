'use client';

import React from 'react';

interface HeaderProps {
  onAddClick: () => void;
}

export default function Header({ onAddClick }: HeaderProps) {
  return (
    <div className="navbar bg-base-200 shadow-md rounded-box mb-6">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">Todo Actions</a>
      </div>
      <div className="flex-none">
        <button className="btn btn-primary" onClick={onAddClick}>
          Add Todo
        </button>
      </div>
    </div>
  );
}
