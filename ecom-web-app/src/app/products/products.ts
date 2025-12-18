import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {

  products: any;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {
  }

  ngOnInit() {
    this.http.get('http://localhost:8880/inventory-service/api/products').subscribe({
      next: (data) => {
        this.products = data;
        this.cdr.detectChanges();

      },
      error: (err) => {
      }
    })
  }
}
