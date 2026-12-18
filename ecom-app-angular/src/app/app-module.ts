import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './navbar/navbar';
import { Products } from './products/products';
import { Customers } from './customers/customers';
import { Login } from './login/login';
import {FormsModule} from '@angular/forms';

@NgModule({
  declarations: [App, Navbar, Products, Customers, Login],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
