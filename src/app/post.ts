import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';



export interface Post{
  id:number,
  title:string,
  body:string,
  userid:number
}


@Injectable({
  providedIn: 'root',
})


export class Post {
  private apiUrl ="https://jsonplaceholder.typicode.com/posts";
  //to this apiurl we have to give http request.
  constructor(private http:HttpClient){}


    getPosts():Observable<Post[]>{
      return this.http.get<Post[]>(this.apiUrl)
    }

    getPost(id:number):Observable<Post>{
      return this.http.get<Post>(`${this.apiUrl}/${id}`);
    }

    addPost(post:Partial<Post>):Observable<Post>{
      return this.http.post<Post>(this.apiUrl,post)
    }

    updatePost(id: number, updated: { title: string; id: number; body: string; userid: number; }, post: Post){
      return this.http.put<Post>(`${this.apiUrl}/${post.id}`,post)
    }

    deletePost(id:number):Observable<any>{
      return this.http.delete<Post>(`${this.apiUrl}/${id}`)
    }
}
