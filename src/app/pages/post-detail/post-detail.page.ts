import { ToastController } from '@ionic/angular';
// post-detail.page.ts

import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonModal,
  IonSpinner,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BehaviorSubject, catchError, EMPTY, finalize } from 'rxjs';
import { HttpClientServiceTs } from 'src/app/http-service/http-client.service.ts';
import { PostModel } from 'src/store/models/post.model';
import { OverlayEventDetail } from '@ionic/core/components';
import { presentToast } from 'src/app/utils/successToast';

@Component({
  selector: 'app-post-detail',
  templateUrl: './post-detail.page.html',
  styleUrls: ['./post-detail.page.scss'],
  standalone: true,
  imports: [

    IonCardHeader,
    IonInput,
    IonSpinner,
    IonTextarea,
    ReactiveFormsModule,
    IonButton,
    IonButtons,
    IonCardContent,
    IonCardSubtitle,
    IonCardTitle,
    IonItem,
    IonModal,
    RouterModule,
    CommonModule,
    FormsModule,
    IonBackButton,
    IonCard,
    IonToolbar,
    IonTitle,
    IonHeader,
    IonContent,
  ]
})
export class PostDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private httpService = inject(HttpClientServiceTs);

  post = new BehaviorSubject<PostModel | null>(null);
  postDetailsLoading = new BehaviorSubject<boolean>(false);
  postDetailsError = new BehaviorSubject<string | null>(null);
  updateLoading = new BehaviorSubject<boolean>(false);

  updateFormGroup: FormGroup;
  currentPostId: string = '';

  @ViewChild(IonModal) modal!: IonModal;

  constructor(private fb: FormBuilder,private toastController:ToastController) {
    this.updateFormGroup = this.fb.group({
      userId: [{ value: '', disabled: true }, Validators.required],
      title: [''],
      body: ['']
    });
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id: (string | null) = params.get('id');
      if (id) {
        this.currentPostId = id;
        this.loadPostDetails(id);
      }
    });
  }

  loadPostDetails(id: string) {
    this.postDetailsLoading.next(true);
    this.postDetailsError.next(null);

    this.httpService.GetPostDetails(id)
      .pipe(
        finalize(() => this.postDetailsLoading.next(false)),
        catchError((err: any) => {
          this.postDetailsError.next(err?.message || "There was an error while fetching post details");
          return EMPTY;
        })
      )
      .subscribe({
        next: (res) => {
          const post = Object.values(res);
          if (Array.isArray(post) && post.length > 0) {
            this.post.next(post[0]);


            this.updateFormGroup.patchValue({
              userId: post[0].userId,
              title: post[0]?.title || '',
              body: post[0]?.body || ''
            });

          }
        }
      });
  }

  cancel() {
    this.modal.dismiss(null, 'cancel');
    if (this.post.value) {
      this.updateFormGroup.patchValue({
        userId: this.post.value.userId,
        title: this.post.value?.title || '',
        body: this.post.value?.body || ''
      });
    }
  }

  confirm() {
    if (this.updateFormGroup.valid && !this.updateLoading.value) {
      this.updateLoading.next(true);

      const formValue = this.updateFormGroup.getRawValue();

      const updateBody = {
        userId: formValue.userId,
        title: formValue.title,
        body: formValue.body
      };

      this.httpService.UpdatePost(this.currentPostId, updateBody)
        .pipe(
          finalize(() => this.updateLoading.next(false)),
          catchError((err: any) => {
            alert(err?.message || 'Failed to update post');
            return EMPTY;
          })
        )
        .subscribe({
          next: (updatedPost) => {
            const updatedPostData = Object.values(updatedPost)
            presentToast(this.toastController,"Post Updated Successfully")
            this.post.next(updatedPostData[0]);
            this.modal.dismiss(updatedPost, 'confirm');
          }
        });
    }
  }

  onWillDismiss(event: CustomEvent<OverlayEventDetail>) {
    if (event.detail.role === 'confirm') {

    }
  }
}