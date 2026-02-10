import { Component, signal, effect, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { TodoInputComponent } from './components/todo-input/todo-input.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeaderComponent, TodoInputComponent, TodoListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  todos = signal<Todo[]>(this.loadTodos());

  totalTasks = computed(() => this.todos().length);
  completedTasks = computed(() => this.todos().filter((t: Todo) => t.completed).length);

  constructor() {
    effect(() => {
      localStorage.setItem('todos', JSON.stringify(this.todos()));
    });
  }

  handleAddTodo(text: string) {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false
    };
    this.todos.update((t: Todo[]) => [...t, newTodo]);
  }

  handleToggleTodo(id: number) {
    this.todos.update((t: Todo[]) => t.map((todo: Todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }

  handleDeleteTodo(id: number) {
    this.todos.update((t: Todo[]) => t.filter((todo: Todo) => todo.id !== id));
  }

  private loadTodos(): Todo[] {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  }
}
