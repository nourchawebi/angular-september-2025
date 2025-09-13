import { Component } from '@angular/core';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent {
title="welcome to user page"
  image="assets/img/bg/pattern-01.png"
  name="nour"
  buttonClass:string='template1'
  property:boolean=false;
color:string[]=['purple','blue','red','green','orange','pink','yellow']
  currentColor:string=this.color[0];
colorIndex:number=0;
chnagecolor(){
  this.colorIndex=(this.colorIndex+1)% this.color.length;
  this.currentColor=this.color[this.colorIndex]
}

onClick(){
  alert('Button clicked!')
}
togglecolor(){
  this.buttonClass= this.buttonClass==='template1'?'template2':'template1';
}

/* conditions */
  isVisible=false;
  items:string[]=["item1","item2","item3"]
}
