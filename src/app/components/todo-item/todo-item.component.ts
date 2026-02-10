import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

@Component({
    selector: 'app-todo-item',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="todo-item" [class.completed]="todo().completed">
      <label class="checkbox-wrapper">
        <input 
          type="checkbox" 
          [checked]="todo().completed" 
          (change)="toggle.emit(todo().id)"
        >
        <div class="custom-checkbox">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
      </label>
      
      <span class="todo-text">{{ todo().text }}</span>

      <button class="delete-btn" (click)="remove.emit(todo().id)" aria-label="Delete task">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 6h18"></path>
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
        </svg>
      </button>
    </div>
  `,
    styles: [`
    .todo-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px 20px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid transparent;
      border-radius: 16px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      animation: slideIn 0.4s ease-out backwards;
    }
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-12px); }
      to { opacity: 1; transform: translateX(0); }
    }
    .todo-item:hover {
      background: rgba(255, 255, 255, 0.06);
      border-color: var(--glass-border);
      transform: translateX(6px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    .todo-item.completed {
      opacity: 0.5;
    }
    .todo-item.completed .todo-text {
      text-decoration: line-through;
      color: var(--text-muted);
    }
    .checkbox-wrapper {
      cursor: pointer;
      display: flex;
      align-items: center;
    }
    .checkbox-wrapper input {
      display: none;
    }
    .custom-checkbox {
      width: 24px;
      height: 24px;
      border: 2px solid var(--glass-border);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }
    .checkbox-wrapper input:checked + .custom-checkbox {
      background: var(--success);
      border-color: var(--success);
      transform: scale(1.1);
    }
    .custom-checkbox svg {
      width: 16px;
      height: 16px;
      color: white;
      display: none;
      filter: drop-shadow(0 1px 1px rgba(0,0,0,0.2));
    }
    .checkbox-wrapper input:checked + .custom-checkbox svg {
      display: block;
    }
    .todo-text {
      flex: 1;
      font-size: 1.05rem;
      font-weight: 500;
      color: var(--text-main);
    }
    .delete-btn {
      padding: 10px;
      color: var(--text-muted);
      border-radius: 10px;
      opacity: 0;
      transition: all 0.2s ease;
    }
    .todo-item:hover .delete-btn {
      opacity: 1;
    }
    .delete-btn:hover {
      color: var(--danger);
      background: rgba(255, 0, 0, 0.15);
      transform: rotate(8deg) scale(1.1);
    }
  `]
})
export class TodoItemComponent {
    todo = input.required<Todo>();
    toggle = output<number>();
    remove = output<number>();
}
