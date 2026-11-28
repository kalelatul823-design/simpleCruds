import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Ilaibary } from '../../models/laibary';
import { laibaryArr } from '../../const/laibaryData';
import { UuidService } from '../../services/uuid.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-laibary-managment',
  templateUrl: './laibary-managment.component.html',
  styleUrls: ['./laibary-managment.component.scss']
})
export class LaibaryManagmentComponent implements OnInit {
@ViewChild('bookNameRef') _bookNameRef !: ElementRef;
@ViewChild('authorRef') _authorRef !: ElementRef;
@ViewChild('priceRef') _priceRef !: ElementRef;
@ViewChild('categoryRef') _categoryRef !: ElementRef;
@ViewChild('publishedDateRef') _publishedDateRef !: ElementRef;
@ViewChild('copiesRef') _copiesRef !: ElementRef;

editId !: string
isInEditMode : boolean = false;
  laibaryArrs : Array<Ilaibary> = laibaryArr
  constructor(
    private _uuid : UuidService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  }
onAddBook(){
  let newObj : Ilaibary = {
    bookName : this._bookNameRef.nativeElement.value,
    authorName : this._authorRef.nativeElement.value,
    bookPrice : this._priceRef.nativeElement.value,
    category : this._categoryRef.nativeElement.value,
    publishedDate : this._publishedDateRef.nativeElement.value,
    copies : this._copiesRef.nativeElement.value,
    id : this._uuid.getUuid()
  }

  this.laibaryArrs.push(newObj)

  this._bookNameRef.nativeElement.value = ''
this._authorRef.nativeElement.value = ''
this._priceRef.nativeElement.value = ''
this._categoryRef.nativeElement.value = ''
this._publishedDateRef.nativeElement.value = ''
this._copiesRef.nativeElement.value = ''
}

onEditBook(book : Ilaibary){
  this._bookNameRef.nativeElement.value = book.bookName
this._authorRef.nativeElement.value = book.authorName
this._priceRef.nativeElement.value =book.bookPrice
this._categoryRef.nativeElement.value = book.category
this._publishedDateRef.nativeElement.value = book.publishedDate
this._copiesRef.nativeElement.value =  book.copies
 this.editId = book.id;
 this.isInEditMode = true;

}

onUpdateBook(){
  let updateId = this.editId;
  let updateIndex = this.laibaryArrs.findIndex(b => b.id === updateId)
  let updateObj : Ilaibary = {
    bookName : this._bookNameRef.nativeElement.value,
    authorName : this._authorRef.nativeElement.value,
    bookPrice : this._priceRef.nativeElement.value,
    category : this._categoryRef.nativeElement.value,
    publishedDate : this._publishedDateRef.nativeElement.value,
    copies : this._copiesRef.nativeElement.value,
    id : updateId
  }

  this.laibaryArrs[updateIndex] = updateObj;

  this.isInEditMode = false
    this._bookNameRef.nativeElement.value = ''
this._authorRef.nativeElement.value = ''
this._priceRef.nativeElement.value = ''
this._categoryRef.nativeElement.value = ''
this._publishedDateRef.nativeElement.value = ''
this._copiesRef.nativeElement.value = ''
}

onRemove(deleteId : string){
  let getConfirm = confirm(`Are you sure this book is deleted ?`)

  if(getConfirm){
    let deleteIndex = this.laibaryArrs.findIndex(b => b.id === deleteId)
    this.laibaryArrs.splice(deleteIndex, 1)
  }
}

}
