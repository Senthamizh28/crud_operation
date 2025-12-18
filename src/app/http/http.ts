import { Component } from '@angular/core';
import { Post } from '../post';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-http',
  imports: [CommonModule,FormsModule],
  templateUrl: './http.html',
  styleUrl: './http.css',
})
export class Http {
  posts:Post[]=[]

  constructor(private Post:Post){}


  ngOnInit():void{
    this.Post.getPosts().subscribe((data)=>{
      this.posts=data;
    })
  }



  newPost:Partial<Post> ={
    title:'',body:'',userid:1
  }
  submitPost(){
    this.Post.addPost(this.newPost).subscribe((createdPost)=>{
      this.posts.unshift(createdPost);
      this.newPost={title:'',body:'',userid:1}
    })
  }


deletePost(id: number) {
  this.Post.deletePost(id).subscribe(() => {
    this.posts = this.posts.filter(p => p.id !== id);
  });
}
}


