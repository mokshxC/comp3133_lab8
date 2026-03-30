import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[inputFormat]',
  standalone: false,
})
export class InputFormatDirective {
  constructor(private el: ElementRef<HTMLInputElement>) {}

  @HostListener('blur')
  onBlur(): void {
    const input = this.el.nativeElement;
    if (input?.value != null) {
      input.value = input.value.toUpperCase();
    }
  }
}
