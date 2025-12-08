import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe, CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonInfiniteScroll, IonInfiniteScrollContent, IonRouterLink } from '@ionic/angular/standalone';
import { HttpClientServiceTs } from 'src/app/http-service/http-client.service.ts';
import { BehaviorSubject, catchError, delay, EMPTY, finalize } from 'rxjs';
import { PostModel } from 'src/store/models/post.model';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from "src/app/components/header/header.component";
import { NavbarComponent } from "src/app/components/navbar/navbar.component";

@Component({
  selector: 'app-post',
  templateUrl: './post.page.html',
  styleUrls: ['./post.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonCard, IonCardContent, AsyncPipe, IonInfiniteScroll, IonInfiniteScrollContent, IonRouterLink, RouterLink, HeaderComponent, NavbarComponent]
})
export class PostPage implements OnInit {
  private postService = inject(HttpClientServiceTs)
  allPosts = new BehaviorSubject<PostModel[]>([]);
  posts = new BehaviorSubject<PostModel[]>([]);
  postsLoading = new BehaviorSubject<boolean>(false)
  postsError = new BehaviorSubject<string | null>(null)
  private currentPage = 1;
  private postsPerPage = 10;

  constructor() {
    this.fetchPosts()
  }

  ngOnInit() {
  }
  fetchPosts = () => {
    this.postsLoading.next(true);
    this.postsError.next(null);
    this.postService.GetPosts()
      .pipe(

        finalize(() => {
          this.postsLoading.next(false);
        }),
        catchError((err: any) => {

          this.postsError.next(err?.message || "There was an error while fetching posts")
          return EMPTY
        })
      )
      .subscribe({
        next: (res) => {
          this.allPosts.next(res);
          this.slicePosts();
        }
      })
  }
  slicePosts = () => {
    const allPostsArray = this.allPosts.value;
    const maxLength = allPostsArray.length;
    this.posts.next(allPostsArray.slice(0, Math.min(maxLength, this.currentPage * this.postsPerPage)))
  }
  loadMore(ev: any) {
    this.currentPage++;
    this.slicePosts();
    ev.target.complete();
  }

}
