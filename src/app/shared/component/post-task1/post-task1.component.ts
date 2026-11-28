import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Ipost } from '../../models/post';
import { postArr } from '../../const/postData';
import { UuidService } from '../../services/uuid.service';
import { SnackBarService } from '../../services/snack-bar.service';
import { get } from 'http';

@Component({
  selector: 'app-post-task1',
  templateUrl: './post-task1.component.html',
  styleUrls: ['./post-task1.component.scss'],
})
export class PostTask1Component implements OnInit {
  postArrs: Array<Ipost> = postArr;
  isInEditMode: boolean = false;
  @ViewChild('titleRef') _titleRef!: ElementRef;
  @ViewChild('contentRef') _contentRef!: ElementRef;

  editId!: string;
  constructor(
    private _uuid: UuidService,
    private snackBar: SnackBarService,
  ) {}

  ngOnInit(): void {}

  onAddPost() {
    let newObj: Ipost = {
      title: this._titleRef.nativeElement.value,
      content: this._contentRef.nativeElement.value,
      id: this._uuid.getUuid(),
    };
    this.postArrs.push(newObj);

    this._titleRef.nativeElement.value = '';
    this._contentRef.nativeElement.value = '';
  }

  onEditPost(post: Ipost) {
    this._titleRef.nativeElement.value = post.title;
    this._contentRef.nativeElement.value = post.content;

    this.editId = post.id;
    this.isInEditMode = true;
  }

  onUpdatePost() {
    let updateId = this.editId;
    let updateIndex = this.postArrs.findIndex((p) => p.id === updateId);
    let updateObj: Ipost = {
      title: this._titleRef.nativeElement.value,
      content: this._contentRef.nativeElement.value,
      id: updateId,
    };

    this.postArrs[updateIndex] = updateObj;
    this.editId = '';
    this.isInEditMode = false;
  }

onRemovePost(removeId :string){
  let getConfirm = confirm(`are you sure this post is deleted ?`)

  if(getConfirm){
    let deleteIndex = this.postArrs.findIndex(p => p.id === removeId)
    this.postArrs.splice(deleteIndex, 1)
  }
}

}
