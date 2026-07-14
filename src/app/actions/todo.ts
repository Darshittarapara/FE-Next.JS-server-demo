'use server';

import api from '@/lib/axios';
import { revalidatePath } from 'next/cache';

export interface Todo {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TodoPayload {
  title?: string;
  description?: string;
  completed?: boolean;
}

export async function getTodos(searchParams: { search?: string; status?: string } = {}) {
  try {
    const { search, status } = searchParams;
    let query: string[] = [];
    
    if (search) query.push(`search=${encodeURIComponent(search)}`);
    if (status) query.push(`status=${encodeURIComponent(status)}`);
    
    const queryString = query.length > 0 ? `?${query.join('&')}` : '';
    
    const response = await api.get<Todo[]>(`/todos${queryString}`);
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Error fetching todos:', error);
    return { success: false, error: 'Failed to fetch todos' };
  }
}

export async function addTodo(data: TodoPayload) {
  try {
    const response = await api.post<Todo>('/todos', data);
    revalidatePath('/');
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Error adding todo:', error);
    return { success: false, error: 'Failed to add todo' };
  }
}

export async function updateTodo(id: string, data: TodoPayload) {
  try {
    const response = await api.put<Todo>(`/todos/${id}`, data);
    revalidatePath('/');
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Error updating todo:', error);
    return { success: false, error: 'Failed to update todo' };
  }
}

export async function deleteTodo(id: string) {
  try {
    await api.delete(`/todos/${id}`);
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    console.error('Error deleting todo:', error);
    return { success: false, error: 'Failed to delete todo' };
  }
}
