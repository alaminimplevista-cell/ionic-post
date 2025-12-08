import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import {  IonHeader, IonButtons,IonToolbar } from "@ionic/angular/standalone";

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  imports: [ RouterModule, IonHeader, IonButtons,IonToolbar],
})
export class NavbarComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
