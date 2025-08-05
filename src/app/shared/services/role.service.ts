import { Injectable } from '@angular/core';
import { Role, roleName } from '../../models/role.model';

@Injectable({ providedIn: 'root' })
export class RoleService {
  private roles: Role[] = [];

  constructor() {
    this.loadFromStorage();
  }

  
  private loadFromStorage() {
    const storedRoles = localStorage.getItem('roles');
    if (storedRoles) {
      this.roles = JSON.parse(storedRoles);
    } else {
      this.roles = [
        {
          name: 'admin',
          permissions: {
            pages: ['dashboard', 'users', 'roles'],
            features: ['addUser', 'editUser', 'deleteUser']
          }
        },
        {
          name: 'employee',
          permissions: {
            pages: ['dashboard'],
            features: ['view']
          }
        }
      ];
      this.saveToStorage();
    }
  }

  private saveToStorage() {
    localStorage.setItem('roles', JSON.stringify(this.roles));
  }

  getRoles(): Role[] {
    console.log(this.roles);
    
    return [...this.roles];
    
  }
addRole(role: Role): void {
  const exists = this.roles.some(r => r.name === role.name);
  if (!exists) {
    this.roles.push(role);
  }
}
  getRoleByName(name: 'admin' | 'employee'): Role | undefined {
    return this.roles.find(r => r.name === name);
  }

  
  updateRoleByName(name: roleName, updatedRole: Role): void {
    const index = this.roles.findIndex(role => role.name === name);
    if (index !== -1) {
      this.roles[index] = updatedRole;
    }
  }
}
