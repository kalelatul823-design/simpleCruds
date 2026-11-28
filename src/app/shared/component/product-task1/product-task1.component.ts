import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Iproduct } from '../../models/product';
import { productArr } from '../../const/productData';
import { UuidService } from '../../services/uuid.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-product-task1',
  templateUrl: './product-task1.component.html',
  styleUrls: ['./product-task1.component.scss'],
})
export class ProductTask1Component implements OnInit {
  editId!: string;
  isInEditMode: boolean = false;
  productArrs: Array<Iproduct> = productArr;
  @ViewChild('nameRef') _nameRef!: ElementRef;
  @ViewChild('descriptionRef') _descriptionRef!: ElementRef;
  @ViewChild('imageRef') _imageRef!: ElementRef;
  @ViewChild('priceRef') _priceRef!: ElementRef;
  @ViewChild('statusRef') _statusRef!: ElementRef;
  constructor(
    private _uuid: UuidService,
    private _snackBar: SnackBarService,
  ) {}

  ngOnInit(): void {}

  onAddProduct() {
    let newObj: Iproduct = {
      name: this._nameRef.nativeElement.value,
      description: this._descriptionRef.nativeElement.value,
      image: this._imageRef.nativeElement.value,
      price: this._priceRef.nativeElement.value,
      status: this._statusRef.nativeElement.value,
      id: this._uuid.getUuid(),
    };
    this.productArrs.push(newObj);
    this._snackBar.snackbar(`this product is added successfully`)
    this._nameRef.nativeElement.value = '';
    this._descriptionRef.nativeElement.value = '';
    this._imageRef.nativeElement.value = '';
    this._priceRef.nativeElement.value = '';
    this._statusRef.nativeElement.value = '';
  }

  onEditProduct(productObj: Iproduct) {
    this._nameRef.nativeElement.value = productObj.name;
    this._descriptionRef.nativeElement.value = productObj.description;
    this._imageRef.nativeElement.value = productObj.image;
    this._priceRef.nativeElement.value = productObj.price;
    this._statusRef.nativeElement.value = productObj.status;

    this.editId = productObj.id;
    this.isInEditMode = true;
  }

  onUpdateProduct() {
    let updateId = this.editId;
    let updateIndex = this.productArrs.findIndex((p) => p.id === updateId);
    let updateObj: Iproduct = {
      name: this._nameRef.nativeElement.value,
      description: this._descriptionRef.nativeElement.value,
      image: this._imageRef.nativeElement.value,
      price: this._priceRef.nativeElement.value,
      status: this._statusRef.nativeElement.value,
      id: updateId,
    };
    this.productArrs[updateIndex] = updateObj;
    this._snackBar.snackbar(`this product is Updated successfully`)
    this._nameRef.nativeElement.value = '';
    this._descriptionRef.nativeElement.value = '';
    this._imageRef.nativeElement.value = '';
    this._priceRef.nativeElement.value = '';
    this._statusRef.nativeElement.value = '';

    this.isInEditMode = false;
    this.editId = '';
  }

  onRemoveProduct(removeId : string){
    let getConfirm = confirm(`Are you sure this product with id ${removeId} is deleted ?`)

    if(getConfirm){
      let removeIndex = this.productArrs.findIndex(p => p.id === removeId)
      this.productArrs.splice(removeIndex, 1);
      this._snackBar.snackbar(`this product is deleted successfully`)
    }
  }


}
