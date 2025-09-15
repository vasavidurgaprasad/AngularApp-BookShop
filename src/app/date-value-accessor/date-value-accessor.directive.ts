import { Directive, ElementRef, forwardRef, HostListener } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

const DATE_VALUE_PROVIDER = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DateValueAccessorDirective),
  multi: true
}

@Directive({
  //selector: '[bspDateValueAccessor]'
  selector: 'input[type=date][ngModel], input[type=date][formControl], input[type=date][formControlName]',
  standalone: true,
  providers: [DATE_VALUE_PROVIDER],
})
export class DateValueAccessorDirective implements ControlValueAccessor{

  constructor(private element: ElementRef) { }

  // The function to call when the value changes
  @HostListener('input', ['$event.target.valueAsDate']) private onChange!: Function
  registerOnChange(fn: Function): void {
    this.onChange = (valueAsDate: Date) => { fn(valueAsDate); };
  }

  // The function to call when the control is touched
  @HostListener('blur', []) private onTouched!: Function
  registerOnTouched(fn: any): void {
    this.onTouched = fn
  }
  
  // The function to call when the value changes
  writeValue(newValue: any){
    if(newValue instanceof Date){
      this.element.nativeElement.value = newValue.toISOString().split('T')[0];
    }
  }
}
