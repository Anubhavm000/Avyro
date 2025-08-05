import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { RoleService } from '../../../shared/services/role.service';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-user-form',
  standalone: true,
  templateUrl: './user-form.component.html',
  imports: [CommonModule,ReactiveFormsModule,MatInputModule,MatButtonModule,MatSelectModule]
})
export class UserFormComponent {
  fb = inject(FormBuilder);
  roleService = inject(RoleService);
  dialogRef = inject(MatDialogRef<UserFormComponent>);
  data = inject(MAT_DIALOG_DATA);
  roles: string[] = ['admin', 'employee'];

  userForm: FormGroup = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    role: ['', Validators.required]
  });



  ngOnInit() {
    if (this.data?.user) {
      this.userForm.patchValue(this.data.user);
    }
  }

  save() {
    if (this.userForm.valid) {
      this.dialogRef.close(this.userForm.value);
    }
  }

  cancel() {
    this.dialogRef.close();
  }
}
