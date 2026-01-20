import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
  standalone: true
})
export class ReversePipe implements PipeTransform {

  transform(value: string, makeUppercase: boolean = false): string {
  const reversed = value.split('').reverse().join('');
  return makeUppercase ? reversed.toUpperCase() : reversed;
}

}
