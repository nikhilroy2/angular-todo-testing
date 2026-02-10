import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-todo-input',
    standalone: true,
    imports: [FormsModule],
    template: `
    <div class="input-group">
      <input 
        type="text" 
        [(ngModel)]="newTodoText" 
        (keyup.enter)="emitAdd()" 
        placeholder="Add a new task..."
        aria-label="New todo text"
      >
      <button class="add-btn" (click)="emitAdd()" aria-label="Add task">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </button>
    </div>
  `,
    styles: [`
    .input-group {
      position: relative;
      display: flex;
      gap: 12px;
      margin-bottom: 2.5rem;
    }
    input {
      flex: 1;
      padding: 16px 24px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--glass-border);
      border-radius: 16px;
      color: var(--text-main);
      font-size: 1.1rem;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    input:focus {
      background: rgba(255, 255, 255, 0.08);
      border-color: var(--primary);
      box-shadow: 0 0 0 4px rgba(100, 100, 255, 0.15);
    }
    .add-btn {
      width: 56px;
      height: 56px;
      background: var(--primary);
      color: white;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(100, 100, 255, 0.3);
    }
    .add-btn:hover {
      background: var(--primary-hover);
      transform: translateY(-2px) scale(1.05);
      box-shadow: 0 6px 16px rgba(100, 100, 255, 0.4);
    }
    .add-btn:active {
      transform: translateY(0) scale(0.95);
    }
  `]
})
export class TodoInputComponent {
    newTodoText = signal('');
    add = output<string>();

    emitAdd() {
        const text = this.newTodoText().trim();
        if (text) {
            this.add.emit(text);
            this.newTodoText.set('');
        }
    }
}
