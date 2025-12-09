import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonInput,
  IonItem,
  IonModal,
  IonRouterLink,
  IonTextarea,
  IonTitle,
  IonToolbar,
}
  from '@ionic/angular/standalone';
import { HttpClientServiceTs } from 'src/app/http-service/http-client.service.ts';
import { BehaviorSubject, catchError, EMPTY, finalize } from 'rxjs';
import { PostModel } from 'src/store/models/post.model';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from "src/app/components/header/header.component";
import { NavbarComponent } from "src/app/components/navbar/navbar.component";
import { capitalizeFirstAlphabetOfSentence } from 'src/app/utils/capitalizeFirstAlphabet';
import { addIcons } from 'ionicons';
import { add, trashOutline } from 'ionicons/icons';
import { ToastController } from '@ionic/angular';
import { presentToast } from 'src/app/utils/successToast';

@Component({
  selector: 'app-post',
  templateUrl: './post.page.html',
  styleUrls: ['./post.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HeaderComponent,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonContent,
    IonFabButton,
    IonHeader,
    IonIcon,
    IonInfiniteScroll,
    IonInfiniteScrollContent,
    IonInput,
    IonItem,
    IonModal,
    IonRouterLink,
    IonTextarea,
    IonTitle,
    IonToolbar,
    NavbarComponent,
    ReactiveFormsModule,
    RouterLink,
  ]
})
export class PostPage implements OnInit {
  private postService = inject(HttpClientServiceTs);
  private fb = inject(FormBuilder);

  allPosts = new BehaviorSubject<PostModel[]>([]);
  posts = new BehaviorSubject<PostModel[]>([]);
  postsLoading = new BehaviorSubject<boolean>(false);
  postsError = new BehaviorSubject<string | null>(null);
  createLoading = new BehaviorSubject<boolean>(false);

  private currentPage = 1;
  private postsPerPage = 10;

  createFormGroup: FormGroup;
  @ViewChild(IonModal) modal!: IonModal;

  constructor(private toastController:ToastController) {
    addIcons({ add, trashOutline });

    this.createFormGroup = this.fb.group({
      userId: ['', Validators.required],
      title: ['', Validators.required],
      body: ['']
    });
  }

  ngOnInit() {
    this.fetchPosts();
  }

  fetchPosts = () => {
    this.postsLoading.next(true);
    this.postsError.next(null);
    this.postService.GetPosts()
      .pipe(
        finalize(() => this.postsLoading.next(false)),
        catchError((err: any) => {
          this.postsError.next(err?.message || "There was an error while fetching posts");
          return EMPTY;
        })
      )
      .subscribe({
        next: (res) => {
          const postsArray = Object.values(res);
          this.allPosts.next(
            postsArray.map(p => ({
              ...p,
              title: capitalizeFirstAlphabetOfSentence(p.title)
            }))
          );
          this.currentPage = 1;
          this.slicePosts();
        }
      });
  }

  slicePosts = () => {
    const allPostsArray = this.allPosts.value;
    const maxLength = allPostsArray.length;
    this.posts.next(allPostsArray.slice(0, Math.min(maxLength, this.currentPage * this.postsPerPage)));
  }

  loadMore(ev: any) {
    this.currentPage++;
    this.slicePosts();
    ev.target.complete();
  }

  cancelCreate() {
    this.modal.dismiss(null, 'cancel');
    this.createFormGroup.reset();
  }

  confirmCreate() {
    if (this.createFormGroup.valid && !this.createLoading.value) {
      this.createLoading.next(true);

      const formValue = this.createFormGroup.value;
      const createBody = {
        userId: parseInt(formValue.userId),
        title: formValue.title,
        body: formValue.body
      };

      this.postService.CreatePost(createBody)
        .pipe(
          finalize(() => this.createLoading.next(false)),
          catchError((err: any) => {
            alert(err?.message || 'Failed to create post');
            return EMPTY;
          })
        )
        .subscribe({
          next: (newPost) => {
            presentToast(this.toastController,"Post Created Successfully")
            this.modal.dismiss(newPost, 'confirm');
            this.createFormGroup.reset();
            this.fetchPosts();
          }
        });
    }
  }

  deletePost(postId: number, event: Event) {

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    if (confirm('Are you sure you want to delete this post?')) {
      this.postService.DeletePost(postId.toString())
        .pipe(
          catchError((err: any) => {
            alert(err?.message || 'Failed to delete post');
            return EMPTY;
          })
        )
        .subscribe({
          next: () => {
            const updatedPosts = this.allPosts.value.filter(p => p.id !== postId);
            presentToast(this.toastController,"Post Deleted Successfully")
            this.allPosts.next(updatedPosts);
            this.slicePosts();
          }
        });
    }
  }
}