import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReversePipe } from './shared/reverse-pipe';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from './shared/filter-pipe';





@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ReversePipe, FilterPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  searchText: string = '';


  today = new Date();

  message = 'welcome to angular pipes';

  amount = 123456.789;

  discount = 0.256;

  users = ['Aishwarya', 'Rahul', 'Sneha', 'Vikram'];

  product = {
    name: 'Laptop',
    price: 85000,
    inStock: true
  };

  asyncData = new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve('Async pipe data loaded');
    }, 3000);
  });
}
