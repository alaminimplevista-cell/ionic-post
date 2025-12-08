import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BehaviorSubject, catchError, EMPTY, finalize } from 'rxjs';
import { HttpClientServiceTs } from 'src/app/http-service/http-client.service.ts';
import { PostModel } from 'src/store/models/post.model';

@Component({
  selector: 'app-post-detail',
  templateUrl: './post-detail.page.html',
  styleUrls: ['./post-detail.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule,RouterModule]
})
export class PostDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private httpService = inject(HttpClientServiceTs)
  post = new BehaviorSubject<PostModel|null>(null)
  postDetailsLoading = new BehaviorSubject<boolean>(false)
  postDetailsError = new BehaviorSubject<string|null>(null);
  constructor() { }

  ngOnInit() {
    this.route.paramMap.subscribe(params=>{
      const id:(string|null) = params.get('id');
      if(id){
        this.postDetailsLoading.next(true)
        this.postDetailsError.next(null)
        this.httpService.GetPostDetails(id)
        .pipe(
          finalize(()=>{
            this.postDetailsLoading.next(false)
          }),
          catchError((err:any)=>{
            this.postDetailsError.next(err?.message||"There was an error while fetching post details")
            return EMPTY;
          })
        )
        .subscribe({
          next:(res)=>{
            this.post.next(res)
            
            
          }
        })
      }
    })
  }

}
