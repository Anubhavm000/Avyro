import { Injectable } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';
import { User } from '../../models/user.model'; 

@Injectable({ providedIn: 'root' })
export class UserService {

  private STORAGE_KEY = 'users';

  constructor() {
    this.initializeUsers(); 
  }

  private initializeUsers() {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (!stored) {
      const defaultUsers: User[] = [
        { id: uuidv4(), username: 'admin', password: 'admin123', role: 'admin' },
        { id: uuidv4(), username: 'user', password: 'user123', role: 'employee' }
      ];
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(defaultUsers));
    }
  }

  getUsers(): User[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  addUser(user: User): void {
    const users = this.getUsers();
    user.id = uuidv4(); 
    users.push(user);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
  }

  updateUser(id: string, updatedUser: Partial<User>): void {
    const users = this.getUsers();
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updatedUser };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
    }
  }

  deleteUser(id: string): void {
    let users = this.getUsers();
    users = users.filter(u => u.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
  }

  getUserById(id: string): User | undefined {
    const users = this.getUsers();
    return users.find(u => u.id === id);
  }
}
