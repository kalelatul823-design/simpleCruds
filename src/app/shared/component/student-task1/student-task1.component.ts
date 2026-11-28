import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istudent } from '../../models/student';
import { studentArr } from '../../const/studentData';
import { UuidService } from '../../services/uuid.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-student-task1',
  templateUrl: './student-task1.component.html',
  styleUrls: ['./student-task1.component.scss'],
})
export class StudentTask1Component implements OnInit {
  editId!: string;
  isInEditMode: boolean = false;
  studentArrs: Array<Istudent> = studentArr;
  constructor(
    private _uuid: UuidService,
    private _snackBar: SnackBarService,
  ) {}

  @ViewChild('fnameRef') _fnameRef!: ElementRef;
  @ViewChild('lnameRef') _lnameRef!: ElementRef;
  @ViewChild('emailRef') _emailRef!: ElementRef;
  @ViewChild('contactRef') _contactRef!: ElementRef;

  ngOnInit(): void {}

  onAddStudent() {
    let newObj: Istudent = {
      fname: this._fnameRef.nativeElement.value,
      lname: this._lnameRef.nativeElement.value,
      email: this._emailRef.nativeElement.value,
      contact: this._contactRef.nativeElement.value,
      id: this._uuid.getUuid(),
    };
    this.studentArrs.push(newObj);
    this._snackBar.snackbar(`this student is added successfully`)
    this._fnameRef.nativeElement.value = '';
    this._lnameRef.nativeElement.value = '';
    this._emailRef.nativeElement.value = '';
    this._contactRef.nativeElement.value = '';
  }

  onEditStudent(student: Istudent) {
    this._fnameRef.nativeElement.value = student.fname;
    this._lnameRef.nativeElement.value = student.lname;
    this._emailRef.nativeElement.value = student.email;
    this._contactRef.nativeElement.value = student.contact;

    this.editId = student.id;
    this.isInEditMode = true;
  }

  onUpdateStudent(){
    let updateId = this.editId;
    let updateIndex = this.studentArrs.findIndex(s => s.id === updateId)
    let updateObj : Istudent= {
       fname: this._fnameRef.nativeElement.value,
      lname: this._lnameRef.nativeElement.value,
      email: this._emailRef.nativeElement.value,
      contact: this._contactRef.nativeElement.value,
      id: updateId,
    }
    this.studentArrs[updateIndex]= updateObj
    this._snackBar.snackbar(`this student is updated successfully`)
    this.editId = ''
     this._fnameRef.nativeElement.value = '';
    this._lnameRef.nativeElement.value = '';
    this._emailRef.nativeElement.value = '';
    this._contactRef.nativeElement.value = '';
  }

onDeleteStudent(deletId : string){
  let getConfirm = confirm(`Are you sure this student with id ${deletId} is deleted ?`)
  if(getConfirm){
    let deleteIndex = this.studentArrs.findIndex(s => s.id === deletId)
    this.studentArrs.splice(deleteIndex, 1)
    this._snackBar.snackbar(`this student is deleted successfully`)
  }
}

}
