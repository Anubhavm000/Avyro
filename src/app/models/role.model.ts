export type roleName = 'admin' | 'employee';

export interface Role {
  name: roleName; 
  permissions: {
    pages: string[];
    features: string[];
  };
}
