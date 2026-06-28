import React, { useEffect, useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import StatsBar from '../components/StatsBar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

export default function Home() {
  const { tasks, loading, error, loadTasks, loadStats } = useTaskContext();
  const [modal, setModal] = useState(null); // null = closed, {} = new, task = edit
  const [search, setSearch] = useState('');
  const [filterTab, setFilterTab] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  useEffect(() => {
    loadTasks();
    loadStats();
  }, [loadTasks, loadStats]);

  useEffect(() => {
    const params = {};
    if (filterTab === 'active') params.completed = false;
    if (filterTab === 'done') params.completed = true;
    if (filterPriority !== 'all') params.priority = filterPriority;
    if (search) params.search = search;
    loadTasks(params);
  }, [filterTab, filterPriority, search]);

  const tabStyle = (active) => ({
    fontSize: 13,
    padding: '5px 14px',
    borderRadius: 20,
    cursor: 'pointer',
    border: '1px solid',
    borderColor: active ? '#ddd' : 'transparent',
    background: active ? '#f5f5f5' : 'none',
    color: active ? '#1a1a1a' : '#666',
  });

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '24px 16px', fontFamily: 'system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: '#1a1a1a', margin: 0 }}>Task Manager</h1>
          <p style={{ fontSize: 13, color: '#888', margin: '2px 0 0' }}>MERN Stack App — MongoDB + Express + React + Node</p>
        </div>
        <button
          onClick={() => setModal({})}
          style={{
            background: '#1a1a1a',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '9px 16px',
            cursor: 'pointer',
            fontSize: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          + Add task
        </button>
      </div>

      <StatsBar />

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
        {['all', 'active', 'done'].map((t) => (
          <button key={t} style={tabStyle(filterTab === t)} onClick={() => setFilterTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search tasks…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            minWidth: 140,
            padding: '8px 12px',
            border: '1px solid #ddd',
            borderRadius: 8,
            fontSize: 14,
            fontFamily: 'inherit',
            outline: 'none',
          }}
        />
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          style={{
            padding: '8px 12px',
            border: '1px solid #ddd',
            borderRadius: 8,
            fontSize: 14,
            fontFamily: 'inherit',
            outline: 'none',
            minWidth: 130,
          }}
        >
          <option value="all">All priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* Tasks */}
      {loading && <p style={{ color: '#888', textAlign: 'center', padding: 32 }}>Loading tasks…</p>}
      {error && <p style={{ color: '#A32D2D', textAlign: 'center', padding: 16 }}>{error}</p>}
      {!loading && tasks.length === 0 && (
        <div style={{ textAlign: 'center', padding: 48, color: '#888' }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>📋</div>
          <p>No tasks found. Add one to get started!</p>
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {tasks.map((task) => (
          <TaskCard key={task._id} task={task} onEdit={(t) => setModal(t)} />
        ))}
      </div>

      {/* Modal */}
      {modal !== null && (
        <TaskModal
          task={modal._id ? modal : null}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
