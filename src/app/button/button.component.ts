import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  template: `
    <button type="button" class="shared-button" (click)="clicked.emit()">
      {{ label }}
    </button>
  `,
  styles: [`
    .shared-button {
      border: 0;
      border-radius: 999px;
      background: #12355b;
      color: #fff;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      padding: 0.75rem 1.25rem;
    }
  `]
})
export class ButtonComponent {
  @Input() label = 'Shared Button';
  @Output() clicked = new EventEmitter<void>();
}
