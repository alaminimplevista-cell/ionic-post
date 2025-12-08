import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonBadge,
  IonButton,
  IonModal,
  IonItem,
  IonLabel,
  IonButtons,
  IonInput,
  IonCheckbox
} from '@ionic/angular/standalone';
import { BehaviorSubject, catchError, finalize, of } from 'rxjs';
import { TodoModel } from 'src/store/models/todo.model';
import { HttpClientServiceTs } from 'src/app/http-service/http-client.service.ts';
import { HeaderComponent } from "src/app/components/header/header.component";
import { RouterModule } from '@angular/router';
import { NavbarComponent } from "src/app/components/navbar/navbar.component";

@Component({
  selector: 'app-todos',
  templateUrl: './todos.page.html',
  styleUrls: ['./todos.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    AsyncPipe,
    ReactiveFormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonBadge,
    IonButton,
    IonModal,
    IonItem,
    IonLabel,
    IonButtons,
    IonInput,
    IonCheckbox,
    HeaderComponent,
    RouterModule,
    NavbarComponent
]
})
export class TodosPage implements OnInit {
  allTodos = new BehaviorSubject<TodoModel[]>([]);
  todosLoading: WritableSignal<boolean> = signal(false);
  todosError: WritableSignal<string | null> = signal(null);
  isModalOpen: boolean = false;
  createTodoFormGroup: FormGroup;

  private todoService = inject(HttpClientServiceTs);

  constructor(private fb: FormBuilder) {
    this.createTodoFormGroup = this.fb.group({
      userId: [null, Validators.required],
      title: ['', Validators.required],
      completed: [false]
    });
  }

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.todosLoading.set(true);
    this.todosError.set(null);

    this.todoService.GetAllTodos()
      .pipe(
        finalize(() => this.todosLoading.set(false)),
        catchError((err: any) => {
          this.todosError.set(err?.message || "Error fetching todos");
          return of([]);
        })
      )
      .subscribe({
        next: (res: TodoModel[]) => {
          this.allTodos.next(res);
        }
      });
  }

  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
    if (!isOpen) {
      this.createTodoFormGroup.reset({ completed: false });
    }
  }

  handleSubmit() {
    if (this.createTodoFormGroup.valid) {
      
      const formValue = this.createTodoFormGroup.value;
      this.todoService.PostTodo(formValue).subscribe({
        next: (res) => {
          if (res?.id) {
            const currentTodos = this.allTodos.value;
            const newTodo = {
              ...this.createTodoFormGroup.value,
              id: currentTodos.length + 1
            };
            this.allTodos.next([...currentTodos, newTodo]);
            this.setOpen(false);
          }
        }
      })

    }
  }
}