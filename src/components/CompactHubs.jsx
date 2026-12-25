import React from 'react';
import { motion } from 'framer-motion';

/**
 * Compact animated Hub Tab Switcher keeping multiple rich views
 * accessible in one screen without endless vertical scrolling.
 */
export function HubTabBar({ tabs, activeTab, onChange, dark = false, layoutId = 'hub-tab' }) {
  return (
    <div
      className={`hub-tab-bar ${dark ? 'hub-tab-bar-dark' : ''}`}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`hub-tab-btn ${isActive ? 'active' : ''}`}
            onClick={() => onChange(tab.id)}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="hub-tab-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span className="hub-tab-label">
              {Icon && <Icon size={14} />}
              {tab.label}
              {tab.count !== undefined && (
                <span className="hub-tab-count">{tab.count}</span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
