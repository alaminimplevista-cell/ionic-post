import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'post',
    pathMatch: 'full',
  },
  {
    path: 'post',
    loadComponent: () => import('./pages/post/post.page').then( m => m.PostPage)
  },
  {
    path: 'post-details/:id',
    loadComponent: () => import('./pages/post-detail/post-detail.page').then( m => m.PostDetailPage)
  },
  {
    path: 'todos',
    loadComponent: () => import('./pages/todos/todos.page').then( m => m.TodosPage)
  },
  {
    path: 'todo-details/:id',
    loadComponent: () => import('./pages/todo-details/todo-details.page').then( m => m.TodoDetailsPage)
  },
];
