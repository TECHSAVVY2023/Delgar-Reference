export interface ApiCategory {
  id?: number;
  category_id?: number;
  name: string;
  slug: string;
  created_on: string;
  is_active: boolean;
  created_by?: number | null;
  image?: string;
}

export interface UserData {
  id?: number;
  email: string;
  password?: string;
  usertype: 'Admin' | 'Staff' | 'Customer';
  username: string;
  age: number;
  fname: string;
  mname: string;
  lname: string;
  is_active: boolean;
}