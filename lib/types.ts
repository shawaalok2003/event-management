export type Role = 'admin' | 'vendor' | 'user';

export type VendorCategory = 'Catering' | 'Florist' | 'Decoration' | 'Lighting';

export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
  role: Role;
  category?: VendorCategory;
  status?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  vendorId: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  imageUrl?: string;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  productName: string;
}

export type OrderStatus = 'pending' | 'received' | 'ready_for_shipping' | 'out_for_delivery' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  userId: string;
  vendorId: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  userEmail: string;
  userName: string;
  customerPhone?: string;
  paymentMethod?: 'Cash' | 'UPI';
  address?: string;
  state?: string;
  city?: string;
  pinCode?: string;
  createdAt: string;
}

export type MembershipPlan = '6m' | '1y' | '2y';
export type MembershipStatus = 'active' | 'cancelled';

export interface Membership {
  id: string;
  membershipNumber: string;
  memberType: 'user' | 'vendor';
  memberId: string;
  plan: MembershipPlan;
  startDate: string;
  endDate: string;
  status: MembershipStatus;
}

export interface Guest {
  id: string;
  userId: string;
  name: string;
  email: string;
  attending: boolean;
  notes?: string;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
}

export interface ProductRequest {
  id: string;
  userId: string;
  productName: string;
  description: string;
  userEmail: string;
  status: 'pending' | 'reviewed';
  createdAt: string;
}


