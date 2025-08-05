import { Injectable } from '@angular/core';
import { RoleService } from '../shared/services/role.service';
import { Role } from '../models/role.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private users = [
    { username: 'admin', password: 'admin123', role: 'admin' },
    { username: 'user', password: 'user123', role: 'employee' }
  ];

  constructor(private roleService: RoleService) {}

  login(username: string, password: string) {
    const user = this.users.find(u => u.username === username && u.password === password);
    if (user) {
      const role = this.roleService.getRoleByName(user.role as "admin" | "employee");
      if (role) {
        const fullUser = {
          username: user.username,
          role: user.role,
          permissions: role.permissions
        };
        localStorage.setItem('user', JSON.stringify(fullUser));
        return fullUser;
      }
    }
    return null;
  }

  getLoggedInUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  logout() {
    localStorage.removeItem('user');
  }

  hasPagePermission(page: string): boolean {
    const user = this.getLoggedInUser();
    if (!user?.permissions?.pages) return false;
    return user.permissions.pages.includes(page);
  }

  hasFeaturePermission(feature: string): boolean {
    const user = this.getLoggedInUser();
    if (!user?.permissions?.features) return false;
    return user.permissions.features.includes(feature);
  }

  getCurrentUser(): { username: string; roleId: string; roleName: string } | null {
    const user = this.getLoggedInUser();
    if (user) {
      return { username: user.username, roleId: user.roleId, roleName: user.roleName };
    }
    return null;
  }
}





