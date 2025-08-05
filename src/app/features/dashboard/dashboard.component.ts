import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router,RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../../core/auth.service';
import { User } from '../../models/user.model';
import { UserService } from '../../shared/services/user.services';
import { RoleService } from '../../shared/services/role.service';
import { HasPermissionDirective } from '../../shared/directives/has-permission.directive';
import { MatDialog } from '@angular/material/dialog';
import { UserFormComponent } from '../users/user-form/user-form.component';
import { MatIcon } from "@angular/material/icon";
import { MatTableModule } from '@angular/material/table';
import { MatSidenavModule } from '@angular/material/sidenav';
import {MatListModule} from "@angular/material/list";
import {MatToolbarModule} from "@angular/material/toolbar"


@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    MatCardModule,
    HasPermissionDirective,
    MatIcon,
    RouterModule,
    MatTableModule,
    MatSidenavModule,
    MatListModule,
    MatToolbarModule
],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  users: User[] = [];

  constructor(private dialog: MatDialog, private userService: UserService, private roleService: RoleService, private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    this.loadUsers()
  }

  loadUsers(): void {
    this.users = this.userService.getUsers();
  }
  addUser(): void {
    const dialogRef = this.dialog.open(UserFormComponent, {
      data: { title: 'Add User' }
    });

    dialogRef.afterClosed().subscribe((newUser: User) => {
      if (newUser) {
        this.userService.addUser(newUser);
        this.loadUsers();
      }
    });
  }

  editUser(user: User): void {
    const dialogRef = this.dialog.open(UserFormComponent, {
      data: { title: 'Edit User', user }
    });

    dialogRef.afterClosed().subscribe((updatedUser: User) => {
      if (updatedUser) {
        this.userService.updateUser(user.id, updatedUser);
        this.loadUsers();
      }
    });
  }

  deleteUser(id: string): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id);
      this.loadUsers();
    }
  }
   

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
