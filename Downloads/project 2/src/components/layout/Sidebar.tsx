import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../../constants/navigation';
import { MenuItem } from '../../types';

interface SidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggleCollapsed: () => void;
  onToggleMobile: () => void;
  onCloseMobile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  isMobileOpen,
  onToggleCollapsed,
  onToggleMobile,
  onCloseMobile,
}) => {
  const [expandedItems, setExpandedItems] = useState<string[]>(['layouts']);

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const renderMenuItem = (item: MenuItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const Icon = item.icon;

    return (
      <div key={item.id}>
        <button
          onClick={() => {
            if (hasChildren) {
              toggleExpanded(item.id);
            }
            // Handle navigation here
          }}
          className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
            item.active
              ? 'bg-blue-600 text-white'
              : 'text-slate-300 hover:bg-slate-700 hover:text-white'
          } ${isCollapsed && level === 0 ? 'justify-center' : ''} ${
            level > 0 ? 'ml-6' : ''
          }`}
        >
          <Icon className={`w-5 h-5 ${isCollapsed && level === 0 ? '' : 'mr-3'}`} />
          {(!isCollapsed || level > 0) && (
            <>
              <span className="flex-1">{item.label}</span>
              {hasChildren && (
                isExpanded ? 
                  <ChevronDown className="w-4 h-4" /> : 
                  <ChevronRight className="w-4 h-4" />
              )}
            </>
          )}
        </button>

        {hasChildren && isExpanded && !isCollapsed && (
          <div className="mt-2 space-y-1">
            {item.children?.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`fixed left-0 top-0 h-full bg-slate-800 text-white transition-all duration-300 z-50 hidden lg:block ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}>
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <div className={`flex items-center space-x-3 ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            {!isCollapsed && <span className="text-xl font-semibold">Dashboard</span>}
          </div>
          <button
            onClick={onToggleCollapsed}
            className="p-1 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {!isCollapsed && (
          <div className="px-4 py-2">
            <p className="text-slate-400 text-xs uppercase tracking-wider">Navigation</p>
          </div>
        )}

        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          {NAVIGATION_ITEMS.map(item => renderMenuItem(item))}
        </nav>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed left-0 top-0 h-full bg-slate-800 text-white transition-transform duration-300 z-50 w-64 lg:hidden ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <span className="text-xl font-semibold">Dashboard</span>
          </div>
          <button
            onClick={onCloseMobile}
            className="p-1 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-2">
          <p className="text-slate-400 text-xs uppercase tracking-wider">Navigation</p>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          {NAVIGATION_ITEMS.map(item => renderMenuItem(item))}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;