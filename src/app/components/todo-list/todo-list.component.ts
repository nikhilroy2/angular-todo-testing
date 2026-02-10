import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoItemComponent } from '../todo-item/todo-item.component';

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

@Component({
    selector: 'app-todo-list',
    standalone: true,
    imports: [CommonModule, TodoItemComponent],
    template: `
    <div class="todo-list">
      @for (todo of todos(); track todo.id) {
        <app-todo-item 
          [todo]="todo" 
          (toggle)="toggle.emit($event)" 
          (remove)="remove.emit($event)"
        />
      } @empty {
        <div class="empty-state">
          <div class="icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 11l3 3L22 4"></path>
              <path d="M22 12v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2h9"></path>
            </svg>
          </div>
          <p>Your task list is empty.</p>
          <span>Time to start something new!</span>
        </div>
      }
    </div>
  `,
    styles: [`
    .todo-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
      max-height: 480px;
      overflow-y: auto;
      padding-right: 12px;
      margin: 0 -12px 0 0;
    }
    .empty-state {
      text-align: center;
      padding: 3rem 1rem;
      color: var(--text-muted);
      border: 2px dashed var(--glass-border);
      border-radius: 24px;
      background: rgba(255, 255, 255, 0.01);
    }
    .icon-box {
      width: 64px;
      height: 64px;
      margin: 0 auto 1.5rem;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .empty-state svg {
      width: 32px;
      height: 32px;
      opacity: 0.4;
    }
    .empty-state p {
      font-size: 1.2rem;
      font-weight: 600;
      color: var(--text-main);
      margin-bottom: 0.25rem;
    }
    .empty-state span {
      font-size: 0.95rem;
      opacity: 0.7;
    }

    /* Custom Scrollbar for the list */
    .todo-list::-webkit-scrollbar {
      width: 6px;
    }
    .todo-list::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 10px;
    }
    .todo-list::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.2);
    }
  `]
})
export class TodoListComponent {
    todos = input.required<Todo[]>();
    toggle = output<number>();
    remove = output<number>();
}
