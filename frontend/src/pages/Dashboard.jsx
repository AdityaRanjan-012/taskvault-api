import React, { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');
  const { user } = useContext(AuthContext);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load tasks');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateOrUpdate = async (taskData) => {
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, taskData);
        toast.success('Task updated successfully');
      } else {
        await api.post('/tasks', taskData);
        toast.success('Task created successfully');
      }
      setIsModalOpen(false);
      setEditingTask(null);
      fetchTasks();
    } catch (error) {
      const msg = error.response?.data?.message || 'Error saving task';
      toast.error(msg);
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        toast.success('Task deleted successfully');
        fetchTasks();
      } catch (error) {
        toast.error('Error deleting task');
        console.error(error);
      }
    }
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);

  if (loading) return <div className="loading-spinner"></div>;

  return (
    <div className="page-container">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}</h1>
        <button className="btn-primary" onClick={() => { setEditingTask(null); setIsModalOpen(true); }}>
          + Create Task
        </button>
      </div>

      <div className="filter-bar">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
        <button className={filter === 'todo' ? 'active' : ''} onClick={() => setFilter('todo')}>To Do</button>
        <button className={filter === 'in-progress' ? 'active' : ''} onClick={() => setFilter('in-progress')}>In Progress</button>
        <button className={filter === 'done' ? 'active' : ''} onClick={() => setFilter('done')}>Done</button>
      </div>

      <div className="task-grid">
        {filteredTasks.length === 0 ? (
          <p className="no-tasks">No tasks found. Create one to get started!</p>
        ) : (
          filteredTasks.map(task => (
            <TaskCard key={task._id} task={task} onEdit={openEditModal} onDelete={handleDelete} />
          ))
        )}
      </div>

      {isModalOpen && (
        <TaskForm 
          initialData={editingTask} 
          onSubmit={handleCreateOrUpdate} 
          onCancel={() => { setIsModalOpen(false); setEditingTask(null); }} 
        />
      )}
    </div>
  );
};

export default Dashboard;
