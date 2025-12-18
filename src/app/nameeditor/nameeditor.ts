import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-nameeditor',
  imports: [ReactiveFormsModule],
  templateUrl: './nameeditor.html',
  styleUrl: './nameeditor.css',
})
export class Nameeditor {
  name = new FormControl('');


  updateName(){
    this.name.setValue('nanve')
  }
}
