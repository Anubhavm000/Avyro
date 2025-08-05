import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule, Router } from '@angular/router';
import { RoleService } from '../../../shared/services/role.service';
import { AuthService } from '../../../core/auth.service';
@Component({
  standalone: true,
  selector: 'app-role-list',
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterModule],
  templateUrl: './role-list.component.html',
  styleUrls: ['./role-list.component.scss']
})
export class RoleListComponent {
  roles = this.roleService.getRoles();
  canAdd = this.auth.hasFeaturePermission('add');

  constructor(private roleService: RoleService, private router: Router,private auth: AuthService) {}

  createRole() {
    this.router.navigate(['/roles/create']);
  }
}
