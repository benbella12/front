import {
  LayoutDashboard,
  Calendar,
  MessageSquare,
  ShoppingCart,
  Mail,
  Kanban,
  Layout,
  Users,
  Settings,
  BarChart3,
  FileText,
} from 'lucide-react';
import { MenuItem } from '../types';

export const NAVIGATION_ITEMS: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/',
    active: true,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: BarChart3,
    path: '/analytics',
  },
  {
    id: 'calendar',
    label: 'Calendar',
    icon: Calendar,
    path: '/calendar',
  },
  {
    id: 'chat',
    label: 'Chat',
    icon: MessageSquare,
    path: '/chat',
  },
  {
    id: 'ecommerce',
    label: 'Ecommerce',
    icon: ShoppingCart,
    path: '/ecommerce',
    children: [
      { id: 'products', label: 'Products', icon: FileText, path: '/ecommerce/products' },
      { id: 'orders', label: 'Orders', icon: FileText, path: '/ecommerce/orders' },
      { id: 'customers', label: 'Customers', icon: Users, path: '/ecommerce/customers' },
    ],
  },
  {
    id: 'email',
    label: 'Email',
    icon: Mail,
    path: '/email',
    children: [
      { id: 'inbox', label: 'Inbox', icon: FileText, path: '/email/inbox' },
      { id: 'compose', label: 'Compose', icon: FileText, path: '/email/compose' },
      { id: 'sent', label: 'Sent', icon: FileText, path: '/email/sent' },
    ],
  },
  {
    id: 'kanban',
    label: 'Kanban Board',
    icon: Kanban,
    path: '/kanban',
  },
  {
    id: 'layouts',
    label: 'Layouts',
    icon: Layout,
    path: '/layouts',
    children: [
      { id: 'vertical', label: 'Vertical', icon: FileText, path: '/layouts/vertical' },
      { id: 'horizontal', label: 'Horizontal', icon: FileText, path: '/layouts/horizontal' },
      { id: 'compact', label: 'Compact', icon: FileText, path: '/layouts/compact' },
    ],
  },
  {
    id: 'users',
    label: 'Users',
    icon: Users,
    path: '/users',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    path: '/settings',
  },
];