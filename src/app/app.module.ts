import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TodoTask1Component } from './shared/component/todo-task1/todo-task1.component';
import { StudentTask1Component } from './shared/component/student-task1/student-task1.component';
import { ProductTask1Component } from './shared/component/product-task1/product-task1.component';
import { PostTask1Component } from './shared/component/post-task1/post-task1.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; 
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { LaibaryManagmentComponent } from './shared/component/laibary-managment/laibary-managment.component';
import { MatButtonModule } from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';


@NgModule({
  declarations: [
    AppComponent,
   
    TodoTask1Component,
    StudentTask1Component,
    ProductTask1Component,
    PostTask1Component,
    LaibaryManagmentComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatSnackBarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
