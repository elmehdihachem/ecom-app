import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-orders',
  standalone: false,
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit{
  orders :any;
  customerId!:number

  constructor(private http:HttpClient, private router: Router, private route:ActivatedRoute, private cdr: ChangeDetectorRef) {
    this.customerId=route.snapshot.params['customerId'];

  }
  ngOnInit(): void{
    this.http.get('http://localhost:8880/billing-service/api/bills/search/byCustomerId?projection=fullOrder&customerId='+this.customerId).subscribe({
      next : (data)=>{
        this.orders=data;
        this.cdr.detectChanges();

      },
      error : (err)=>{}
    });
  }

  getOrderDetails(o: any) {
    this.router.navigateByUrl("/order-details/"+o.id);

  }
}
