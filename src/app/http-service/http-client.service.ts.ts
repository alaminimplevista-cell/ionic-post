import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiEndpoint } from './endpoint';
import { Observable } from 'rxjs';
import { CreatePostBodyModel, PostModel, UpdatePostBodyModel } from 'src/store/models/post.model';
import { environment } from 'src/environments/environment';
import { PostTodoModel, TodoModel } from 'src/store/models/todo.model';


@Injectable({
  providedIn: 'root',
})
export class HttpClientServiceTs {
  private httpClient = inject(HttpClient);
  GetPosts=():Observable<PostModel[]>=>{
    return this.httpClient.get<PostModel[]>(ApiEndpoint.getPosts)
    
  }
  GetPostDetails=(postId:string):Observable<PostModel>=>{
    return this.httpClient.get<PostModel>(`${ApiEndpoint.getPosts}/${postId}`)
    
  }
  UpdatePost=(postId:string,postBody:UpdatePostBodyModel):Observable<PostModel>=>{
    return this.httpClient.put<PostModel>(`${ApiEndpoint.getPosts}/${postId}`,postBody)
  }
  CreatePost=(postBody:CreatePostBodyModel):Observable<PostModel>=>{
    return this.httpClient.post<PostModel>(`${ApiEndpoint.getPosts}`,postBody)
  }
  DeletePost=(postId:string):Observable<PostModel>=>{
    return this.httpClient.delete<PostModel>(`${ApiEndpoint.getPosts}/${postId}`)
  }

  GetAllTodos=():Observable<TodoModel[]>=>{
    return this.httpClient.get<TodoModel[]>(ApiEndpoint.todosUrl);
  }
  GetTodo=(todoId:string):Observable<TodoModel>=>{
    return this.httpClient.get<TodoModel>(`${ApiEndpoint.todosUrl}/${todoId}`)
  }
  PostTodo=(todoBody:PostTodoModel):Observable<TodoModel>=>{
    return this.httpClient.post<TodoModel>(ApiEndpoint.todosUrl,todoBody);
  }
  UpdateTodo=(todoId:string,todoBody:PostTodoModel):Observable<TodoModel>=>{
    return this.httpClient.put<TodoModel>(`${ApiEndpoint.todosUrl}/${todoId}`,todoBody)
  }
  DeleteTodo=(todoId:string):Observable<TodoModel>=>{
    return this.httpClient.delete<TodoModel>(`${ApiEndpoint.todosUrl}/${todoId}`);
  }
}
