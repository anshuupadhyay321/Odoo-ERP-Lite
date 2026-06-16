import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-erp-modal',
  imports: [CommonModule],
  templateUrl: './erp-modal.html',
  styleUrl: './erp-modal.css',
})
export class ErpModal {
  @Input() isOpen = false;
  @Input() title = 'Modal Title';
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}
