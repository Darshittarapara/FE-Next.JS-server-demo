'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { addTodo, updateTodo, Todo } from '@/app/actions/todo';

interface TodoFormProps {
  todo: Todo | null;
  onClose: () => void;
}

interface FormData {
  title: string;
  description: string;
}

export default function TodoForm({ todo, onClose }: TodoFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues: {
      title: '',
      description: '',
    },
  });

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (todo) {
      reset({
        title: todo.title || '',
        description: todo.description || '',
      });
    } else {
      reset({
        title: '',
        description: '',
      });
    }
  }, [todo, reset]);

  const onSubmit = async (data: FormData) => {
    setErrorMsg(null);
    let result;
    if (todo) {
      result = await updateTodo(todo._id, data);
    } else {
      result = await addTodo(data);
    }

    if (result.success) {
      reset();
      onClose();
    } else {
      setErrorMsg(result.error || 'An error occurred');
    }
  };

  return (
    <div className="modal-box">
      <h3 className="font-bold text-lg mb-4">
        {todo ? 'Edit Todo' : 'Add Todo'}
      </h3>
      
      {errorMsg && (
        <div className="alert alert-error mb-4">
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Title</span>
          </label>
          <input
            type="text"
            className={`input input-bordered w-full ${errors.title ? 'input-error' : ''}`}
            placeholder="Enter title"
            {...register('title', {
              required: 'Title is required',
              maxLength: {
                value: 100,
                message: 'Title cannot exceed 100 characters',
              },
            })}
          />
          {errors.title && (
            <label className="label">
              <span className="label-text-alt text-error">{errors.title.message}</span>
            </label>
          )}
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text">Description</span>
          </label>
          <textarea
            className={`textarea textarea-bordered h-24 ${errors.description ? 'textarea-error' : ''}`}
            placeholder="Enter description"
            {...register('description', {
              maxLength: {
                value: 500,
                message: 'Description cannot exceed 500 characters',
              },
            })}
          ></textarea>
          {errors.description && (
            <label className="label">
              <span className="label-text-alt text-error">{errors.description.message}</span>
            </label>
          )}
        </div>

        <div className="modal-action">
          <button type="button" className="btn" onClick={() => { reset(); onClose(); }} disabled={isSubmitting}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? (
              <span className="loading loading-spinner"></span>
            ) : todo ? (
              'Update'
            ) : (
              'Add'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
