import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';

import { RoleService } from '../../../shared/services/role.service';
import { roleName, Role } from '../../../models/role.model';

@Component({
  standalone: true,
  selector: 'app-role-form',
  imports: [CommonModule, ReactiveFormsModule, MatCheckboxModule, MatButtonModule],
  templateUrl: './role-form.component.html',
})
export class RoleFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly roleService = inject(RoleService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  roles: roleName[] = ['admin', 'employee'];

  selectedRoleName: roleName | null = null;

  roleForm = this.fb.group({
    name: ['', Validators.required],
    permissions: this.fb.group({
      pages: this.fb.group({
        dashboard: [false],
        users: [false],
      }),
      features: this.fb.group({
        editUser: [false],
        deleteUser: [false],
      }),
    }),
  });

  ngOnInit(): void {
    const nameParam = this.route.snapshot.paramMap.get('name');

    if (nameParam && this.roles.includes(nameParam as roleName)) {
      this.selectedRoleName = nameParam as roleName;

      const existingRole = this.roleService.getRoleByName(this.selectedRoleName);
      if (existingRole) {
        this.roleForm.patchValue({
          name: existingRole.name,
          permissions: {
            pages: {
              dashboard: existingRole.permissions.pages.includes('dashboard'),
              users: existingRole.permissions.pages.includes('users'),
            },
            features: {
              editUser: existingRole.permissions.features.includes('editUser'),
              deleteUser: existingRole.permissions.features.includes('deleteUser'),
            },
          },
        });
      }
    }
  }

  save(): void {
    const formValue = this.roleForm.value;

    const role: Role = {
      name: formValue.name as roleName,
      permissions: {
        pages: Object.entries(formValue.permissions?.pages ?? {})
          .filter(([_, checked]) => checked)
          .map(([page]) => page),
        features: Object.entries(formValue.permissions?.features ?? {})
          .filter(([_, checked]) => checked)
          .map(([feature]) => feature),
      },
    };

    if (this.selectedRoleName) {
      this.roleService.updateRoleByName(this.selectedRoleName, role);
    } else {
      this.roleService.addRole(role);
    }

    this.router.navigate(['/roles']);
  }
}
