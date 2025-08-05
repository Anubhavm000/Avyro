import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Role } from '../../models/role.model';
import { RoleService } from '../../shared/services/role.service';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule
  ],
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.scss']
})
export class RolesComponent implements OnInit {
  roles: Role[] = [];
  roleForm!: FormGroup;

  pages = ['dashboard', 'users'];
  features = ['editUser', 'deleteUser'];

  constructor(private fb: FormBuilder, private roleService: RoleService) {}

  ngOnInit(): void {
    this.loadRoles();
    this.roleForm = this.fb.group({
      name: ['', Validators.required],
      pages: this.fb.array([]),
      features: this.fb.array([]),
    });
  }

  togglePermission(type: 'pages' | 'features', value: string, event: any): void {
    const formArray = this.roleForm.get(type) as FormArray;
    if (event.checked) {
      formArray.push(this.fb.control(value));
    } else {
      const index = formArray.controls.findIndex(ctrl => ctrl.value === value);
      if (index !== -1) formArray.removeAt(index);
    }
  }

  saveRole(): void {
    const role: Role = this.roleForm.value;
    this.roleService.addRole(role);
    this.loadRoles();
    this.roleForm.reset();
  }

  loadRoles(): void {
    this.roles = this.roleService.getRoles();
  }

  deleteRole(index: number): void {
    this.roleService.deleteRole(index);
    this.loadRoles();
  }
}
