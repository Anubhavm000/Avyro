import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { UserService } from '../../../shared/services/user.services';
import { User } from '../../../models/user.model';
import { RoleService } from '../../../shared/services/role.service';
import { AuthService } from '../../../core/auth.service';
import { Role } from '../../../models/role.model';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { UserFormComponent } from '../user-form/user-form.component';
import { HasPermissionDirective } from '../../../shared/directives/has-permission.directive';
import { MatFormField } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { MatDialog } from '@angular/material/dialog';
@Component({
  standalone: true,
  selector: 'app-user-list',
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatTableModule, MatIconModule, HasPermissionDirective, MatFormField],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  users: User[];
  dataSource = new MatTableDataSource<User>();
  rolesMap: Record<string, string> = {};
  displayedColumns: string[] = ['username', 'role', 'actions'];

  constructor(private dialog: MatDialog,private userService: UserService, private roleService: RoleService, private authService: AuthService) {
    this.users = this.userService.getUsers();
  }

  ngOnInit(): void {
    this.loadUsers();
    this.loadRoles();
  }
  loadUsers() {
    this.users = this.userService.getUsers();
  }

  loadRoles() {
    const roles: Role[] = this.roleService.getRoles();
    this.rolesMap = roles.reduce((map, role) => {
      map[role.name] = role.name;
      return map;
    }, {} as Record<string, string>);
  }

  canEdit(): boolean {
    return this.authService.hasFeaturePermission('editUser');
  }

  canDelete(): boolean {
    return this.authService.hasFeaturePermission('deleteUser');
  }

 deleteUser(userId: string) {
  if (confirm('Are you sure you want to delete this user?')) {
    this.userService.deleteUser(userId);
    this.loadUsers();
  }
}


  addUser() {
    const dialogRef = this.dialog.open(UserFormComponent, {
      width: '400px',
      data: null
    });
    dialogRef.afterClosed().subscribe((result: User) => {
    if (result) {
      this.userService.addUser(result);  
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

onSearch(event: Event): void {
  const input = event.target as HTMLInputElement;
  this.applyFilter(input.value);
}

 applyFilter(filterValue: string): void {
  this.users = this.userService.getUsers().filter(user =>
    user.username.toLowerCase().includes(filterValue.toLowerCase())
  );
}
}
