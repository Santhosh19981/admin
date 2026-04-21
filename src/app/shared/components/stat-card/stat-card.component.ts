import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stat-card.component.html',
})
export class StatCardComponent {
  private sanitizer = inject(DomSanitizer);

  @Input() title: string = '';
  @Input() value: string | number = 0;
  
  private _icon: string = '';
  protected sanitizedIcon: SafeHtml = '';

  @Input()
  set icon(value: string) {
    this._icon = value;
    this.sanitizedIcon = this.sanitizer.bypassSecurityTrustHtml(value);
  }

  get icon(): string {
    return this._icon;
  }

  @Input() color: string = '#1E3A8A';
  @Input() trend?: number;
}
