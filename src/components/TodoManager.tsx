'use client';

import React, { useState } from 'react';
import Header from './Header';
import Filters from './Filters';
import TodoList from './TodoList';
import TodoForm from './TodoForm';
import { Todo } from '@/app/actions/todo';

interface TodoManagerProps {
  todos: Todo[];
}

export default function TodoManager({ todos }: TodoManagerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const handleAddClick = () => {
    setEditingTodo(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (todo: Todo) => {
    setEditingTodo(todo);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTodo(null);
  };

  return (
    <div className="container mx-auto p-4 max-w-5xl">
      <Header onAddClick={handleAddClick} />
      <Filters />
      <TodoList data={todos} onEditClick={handleEditClick} />

      {/* DaisyUI Modal */}
      <dialog className={`modal ${isModalOpen ? 'modal-open' : ''}`}>
        <div className="modal-box">
          <button 
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            onClick={handleCloseModal}
          >
            ✕
          </button>
          {isModalOpen && (
            <TodoForm todo={editingTodo} onClose={handleCloseModal} />
          )}
        </div>
        <form method="dialog" className="modal-backdrop" onClick={handleCloseModal}>
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
}
