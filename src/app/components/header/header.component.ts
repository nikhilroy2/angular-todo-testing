import { Component, input } from '@angular/core';

@Component({
    selector: 'app-header',
    standalone: true,
    template: `
    <header>
      <h1>{{ title() }}</h1>
      <div class="stats">
        <span>{{ completed() }} of {{ total() }} tasks completed</span>
      </div>
    </header>
  `,
    styles: [`
    header {
      margin-bottom: 2.5rem;
      text-align: center;
    }
    header h1 {
      font-size: 3rem;
      font-weight: 800;
      background: linear-gradient(to bottom right, #fff 30%, var(--text-muted));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      letter-spacing: -2px;
      margin-bottom: 0.5rem;
    }
    .stats {
      font-size: 0.9rem;
      color: var(--text-muted);
      font-weight: 500;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
  `]
})
export class HeaderComponent {
    title = input<string>('Tasks');
    total = input<number>(0);
    completed = input<number>(0);
}
