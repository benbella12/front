// Common Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
}

export interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  path: string;
  active?: boolean;
  children?: MenuItem[];
}

export interface StatCardData {
  title: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down';
  icon?: React.ComponentType<any>;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}

export interface Activity {
  id: string;
  type: string;
  message: string;
  timestamp: Date;
  user?: User;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
}