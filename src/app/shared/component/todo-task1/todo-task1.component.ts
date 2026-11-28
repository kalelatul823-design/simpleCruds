import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { UuidService } from '../../services/uuid.service';
import { Itodo } from '../../models/todo';
import { todoArr } from '../../const/todoData';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-todo-task1',
  templateUrl: './todo-task1.component.html',
  styleUrls: ['./todo-task1.component.scss']
})
export class TodoTask1Component implements OnInit {

  isInEditMode : boolean = false;
  todoArrs : Array<Itodo> = todoArr
  editId !: string
  @ViewChild('todoNameRef') _todoNameRef !: ElementRef
  @ViewChild('isCompletedRef') _isCompletedRef !: ElementRef;

  constructor(
    private _uuid : UuidService,
    private _snackBar : SnackBarService
  ) { }
  

  ngOnInit(): void {
  }

  onAddTodo(){
    let newObj : Itodo = {
      todoName : this._todoNameRef.nativeElement.value,
      isCompleted : this._isCompletedRef.nativeElement.value === "yes" ? true : false,
      id : this._uuid.getUuid()
    }
    this.todoArrs.push(newObj)
    this._snackBar.snackbar(`this todo is added successfully`)
    console.log(this.todoArrs)


this._todoNameRef.nativeElement.value = ''
this._isCompletedRef.nativeElement.value = ''
  }


  onEditTodo(todo : Itodo){
     this._todoNameRef.nativeElement.value = todo.todoName;
     this._isCompletedRef.nativeElement.value = todo.isCompleted ? "yes" : "no";

     this.editId = todo.id;
     this.isInEditMode = true;
  }

onUpdateTodo(){
  let updateId = this.editId;
  let updateIndex = this.todoArrs.findIndex(t => t.id === updateId)
  let updateObj = {
     todoName : this._todoNameRef.nativeElement.value,
      isCompleted : this._isCompletedRef.nativeElement.value === "yes" ? true : false,
      id : updateId
  }
  this.todoArrs[updateIndex] = updateObj;
    this._snackBar.snackbar(`this todo with id ${updateId} is updated successfully`)
  this.isInEditMode = false;
  this.editId = ''

  this._todoNameRef.nativeElement.value = ''
this._isCompletedRef.nativeElement.value = ''
}

onDeleteTodo(deleteId : string){
 let getConfirm = confirm(`Are you sure this todo with id ${deleteId} is deleted ?`)
 if(getConfirm){
   let deleteIndex = this.todoArrs.findIndex(t => t.id === deleteId)
  this.todoArrs.splice(deleteIndex, 1)
   this._snackBar.snackbar(`this todo with id ${deleteId} is deleted successfully`)
 }
}

}
