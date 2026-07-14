'use client';

import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from '@tanstack/react-table';
import { updateTodo, deleteTodo, Todo } from '@/app/actions/todo';

interface TodoListProps {
  data: Todo[];
  onEditClick: (todo: Todo) => void;
}

export default function TodoList({ data, onEditClick }: TodoListProps) {
  const handleToggleComplete = async (todo: Todo) => {
    await updateTodo(todo._id, { completed: !todo.completed });
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      await deleteTodo(id);
    }
  };

  const columns = React.useMemo<ColumnDef<Todo>[]>(
    () => [
      {
        accessorKey: 'completed',
        header: 'Status',
        cell: (info) => (
          <label className="cursor-pointer label justify-start gap-2">
            <input
              type="checkbox"
              className="checkbox checkbox-primary"
              checked={info.getValue() as boolean}
              onChange={() => handleToggleComplete(info.row.original)}
            />
            <span>{info.getValue() ? 'Done' : 'Pending'}</span>
          </label>
        ),
      },
      {
        accessorKey: 'title',
        header: 'Title',
        cell: (info) => (
          <span className={`font-semibold ${info.row.original.completed ? 'line-through text-gray-500' : ''}`}>
            {info.getValue() as string}
          </span>
        ),
      },
      {
        accessorKey: 'description',
        header: 'Description',
        cell: (info) => (
          <span className="text-sm text-gray-400">
            {(info.getValue() as string) || 'No description'}
          </span>
        ),
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: (info) => (
          <div className="flex gap-2">
            <button
              className="btn btn-sm btn-outline btn-info"
              onClick={() => onEditClick(info.row.original)}
            >
              Edit
            </button>
            <button
              className="btn btn-sm btn-outline btn-error"
              onClick={() => handleDelete(info.row.original._id)}
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    [onEditClick]
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!data || data.length === 0) {
    return <div className="text-center p-8 bg-base-200 rounded-box">No todos found.</div>;
  }

  return (
    <div className="overflow-x-auto bg-base-200 rounded-box shadow-md">
      <table className="table w-full">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
