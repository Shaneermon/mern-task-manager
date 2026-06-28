import React from 'react';
import { useTaskContext } from '../context/TaskContext';

export default function StatsBar() {
  const { stats } = useTaskContext();

  const cards = [
    { label: 'Total', value: stats.total, color: '#378ADD' },
    { label: 'Completed', value: stats.completed, color: '#1D9E75' },
    { label: 'High Priority', value: stats.highPriority, color: '#A32D2D' },
    { label: 'Overdue', value: stats.overdue, color: '#854F0B' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 24 }}>
      {cards.map((c) => (
        <div
          key={c.label}
          style={{
            background: '#f5f5f5',
            borderRadius: 8,
            padding: '12px 16px',
          }}
        >
          <div style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>{c.label}</div>
          <div style={{ fontSize: 24, fontWeight: 600, color: c.color }}>{c.value}</div>
        </div>
      ))}
    </div>
  );
}
