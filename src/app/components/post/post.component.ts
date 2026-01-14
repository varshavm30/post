import { Component, OnInit } from '@angular/core';
import { Ipost } from 'src/app/models/post';
import { PostService } from 'src/app/service/post.service';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss']
})
export class PostComponent implements OnInit {
postsData : Ipost[] = [];
trackById(index:number,post:Ipost){
  return post.id
}
  constructor(
    private _PostService : PostService//PostService ng created its instance andwe inject in constructor
  ) { }

  ngOnInit(): void {
    this._PostService.fetchPosts()//return observable so hv to subscribe util it donot give data
     .subscribe({
      next :data=>{
        // console.log(data)
        this.postsData=data
      },
      error: err=>{
        console.log(err)
      }
     })
  }  

}
