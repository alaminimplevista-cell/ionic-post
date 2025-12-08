import { Component, inject, Input, OnInit, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonBadge } from '@ionic/angular/standalone';
import { TodoModel } from 'src/store/models/todo.model';
import { HttpClientServiceTs } from 'src/app/http-service/http-client.service.ts';
import { HeaderComponent } from "src/app/components/header/header.component";
import { NavbarComponent } from "src/app/components/navbar/navbar.component";
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-todo-details',
  templateUrl: './todo-details.page.html',
  styleUrls: ['./todo-details.page.scss'],
  standalone: true,
  imports: [IonContent, IonTitle, CommonModule, FormsModule, HeaderComponent, NavbarComponent, IonBadge]
})
export class TodoDetailsPage implements OnInit {
  private todoService = inject(HttpClientServiceTs)
  private activatedRoute = inject(ActivatedRoute)
  todo: WritableSignal<TodoModel | null> = signal(null)
  private todoId: (string | null) = null

  constructor() { }

  ngOnInit() {
    this.todoId = this.activatedRoute.snapshot.paramMap.get('id')
    if (this.todoId !== null) {
      this.loadPostDetails()
    }
  }
  loadPostDetails() {
    this.todoService.GetTodo(this.todoId!).subscribe({
      next: (res) => {
        this.todo.set(res)
      }
    })
  }
}
