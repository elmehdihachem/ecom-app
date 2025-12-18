import {ChangeDetectorRef, Component} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-order-details',
  standalone: false,
  templateUrl: './order-details.html',
  styleUrl: './order-details.css',
})
export class OrderDetails {
  orderDetails :any;
  orderId!:number

  constructor(private http:HttpClient, private router: Router, private route:ActivatedRoute, private cdr: ChangeDetectorRef) {
    this.orderId=route.snapshot.params['orderId'];

  }
  ngOnInit(): void{
    this.http.get('http://localhost:8880/billing-service/bills/'+this.orderId).subscribe({
      next : (data)=>{
        this.orderDetails=data;
        this.cdr.detectChanges();

      },
      error : (err)=>{}
    });
  }


}
