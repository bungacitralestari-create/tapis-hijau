import React from 'react';

export const StatCard = ({ title, value, unit = '', change, changeType = 'positive', icon: Icon, note }) => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft hover:shadow-soft-md transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-on-surface-muted uppercase tracking-wider">{title}</span>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-surface-container-low text-primary flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
        )}
      </div>
      
      <div className="flex items-baseline gap-1.5">
        <span className="text-3xl font-bold text-on-surface tracking-tight">{value}</span>
        {unit && <span className="text-sm font-semibold text-on-surface-muted">{unit}</span>}
      </div>

      {(change || note) && (
        <div className="mt-3 flex items-center gap-2 pt-2 border-t border-slate-50 text-xs">
          {change && (
            <span className={`font-semibold ${changeType === 'positive' ? 'text-emerald-600' : 'text-rose-600'}`}>
              {change}
            </span>
          )}
          {note && <span className="text-on-surface-muted">{note}</span>}
        </div>
      )}
    </div>
  );
};

