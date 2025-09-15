import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[bspRestrictedWordsValidator]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      multi: true,
      useExisting: RestrictedWordsValidatorDirective
    }
  ]
})
export class RestrictedWordsValidatorDirective implements Validator {
@Input('bspRestrictedWordsValidator') restrictedWords: string[] = [];

  validate(control: AbstractControl): ValidationErrors | null {
    // const restrictedWords = ['spam', 'advertisement', 'promo'];
    if(!control.value) {
      return null; // No value to validate, so return null
    }

    // const foundWords = this.restrictedWords.filter(word => {
    //   const regex = new RegExp(`\\b${word}\\b`, 'i'); // Word boundary to match whole words, case-insensitive
    //   return regex.test(control.value);
    // });   
    const foundWords = this.restrictedWords
      .map(word => control.value.includes(word) ? word : null)
      .filter(word => word !== null);

    return foundWords.length > 0 ? 
      { restrictedWords: foundWords.join(', ') } 
      : null;
  }

}
