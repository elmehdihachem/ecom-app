import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Products } from './products/products';
import {HttpClientModule} from '@angular/common/http';
import { Customers } from './customers/customers';
import { Orders } from './orders/orders';
import { OrderDetails } from './order-details/order-details';

@NgModule({
  declarations: [
    App,
    Products,
    Customers,
    Orders,
    OrderDetails
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }
