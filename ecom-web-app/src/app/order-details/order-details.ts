import { Component } from '@angular/core';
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

  constructor(private http:HttpClient, private router: Router, private route:ActivatedRoute) {
    this.orderId=route.snapshot.params['orderId'];

  }
  ngOnInit(): void{
    this.http.get('http://localhost:8880/billing-service/fullOrder/1'+this.orderId).subscribe({
      next : (data)=>{
        this.orderDetails=data;
      },
      error : (err)=>{}
    });
  }

  getOrderDetails(o: any) {
    this.router.navigateByUrl("/order-detqils/"+o.id);

  }

}
