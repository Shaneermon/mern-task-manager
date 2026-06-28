import React from 'react';
import { useTaskContext } from '../context/TaskContext';

const PRIORITY_STYLES = {
  high:   { background: '#FCEBEB', color: '#A32D2D' },
  medium: { background: '#FAEEDA', color: '#854F0B' },
  low:    { background: '#EAF3DE', color: '#3B6D11' },
};

const CATEGORY_COLORS = {
  work: '#378ADD',
  personal: '#1D9E75',
  learning: '#D4537E',
  health: '#BA7517',
};

function formatDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function isOverdue(dueDate, completed) {
  if (!dueDate || completed) return false;
  return new Date(dueDate) < new Date();
}

export default function TaskCard({ task, onEdit }) {
  const { toggleTask, removeTask } = useTaskContext();
  const overdue = isOverdue(task.dueDate, task.completed);

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #e5e5e5',
        borderRadius: 12,
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        opacity: task.completed ? 0.6 : 1,
        transition: 'border-color 0.15s',
      }}
    >
      {/* Checkbox */}
      <div
        onClick={() => toggleTask(task._id)}
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          border: `2px solid ${task.completed ? '#1D9E75' : '#ccc'}`,
          background: task.completed ? '#1D9E75' : 'transparent',
          cursor: 'pointer',
          flexShrink: 0,
          marginTop: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {task.completed && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>

      {/* Body */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: 15,
              fontWeight: 500,
              textDecoration: task.completed ? 'line-through' : 'none',
              color: '#1a1a1a',
            }}
          >
            {task.title}
          </span>
          <span
            style={{
              fontSize: 11,
              padding: '2px 8px',
              borderRadius: 20,
              fontWeight: 500,
              ...PRIORITY_STYLES[task.priority],
            }}
          >
            {task.priority}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: CATEGORY_COLORS[task.category] || '#888',
                display: 'inline-block',
              }}
            />
            <span style={{ fontSize: 12, color: '#666' }}>{task.category}</span>
          </span>
        </div>

        {task.description && (
          <div style={{ fontSize: 13, color: '#666', marginTop: 4 }}>{task.description}</div>
        )}

        {task.dueDate && (
          <div
            style={{
              fontSize: 12,
              marginTop: 4,
              color: overdue ? '#A32D2D' : '#888',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            📅 {formatDate(task.dueDate)} {overdue && '· overdue'}
          </div>
        )}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
        <button
          onClick={() => onEdit(task)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#888',
            padding: '4px 6px',
            borderRadius: 6,
            fontSize: 16,
          }}
          title="Edit"
        >
          ✏️
        </button>
        <button
          onClick={() => removeTask(task._id)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#888',
            padding: '4px 6px',
            borderRadius: 6,
            fontSize: 16,
          }}
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
