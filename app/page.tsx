'use client';

import { useState, useEffect } from 'react';
import { Calendar, Users, Clock, Send, Plus, Trash2, Edit2, CheckCircle } from 'lucide-react';
import { format, addDays, addWeeks, addMonths, parseISO } from 'date-fns';

interface Associate {
  id: string;
  name: string;
  email: string;
  department: string;
  active: boolean;
}

interface WorkTask {
  id: string;
  title: string;
  description: string;
  assignedTo: string[];
  dueDate: string;
  status: 'pending' | 'sent' | 'completed';
  createdAt: string;
}

interface Schedule {
  id: string;
  taskTemplate: string;
  description: string;
  assignees: string[];
  frequency: 'daily' | 'weekly' | 'biweekly' | 'monthly';
  time: string;
  nextRun: string;
  active: boolean;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'associates' | 'schedules' | 'tasks'>('dashboard');
  const [associates, setAssociates] = useState<Associate[]>([]);
  const [tasks, setTasks] = useState<WorkTask[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  // Form states
  const [showAssociateForm, setShowAssociateForm] = useState(false);
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);

  const [newAssociate, setNewAssociate] = useState({ name: '', email: '', department: '' });
  const [newSchedule, setNewSchedule] = useState<{
    taskTemplate: string;
    description: string;
    assignees: string[];
    frequency: 'daily' | 'weekly' | 'biweekly' | 'monthly';
    time: string;
  }>({
    taskTemplate: '',
    description: '',
    assignees: [],
    frequency: 'weekly',
    time: '09:00',
  });
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: [] as string[],
    dueDate: format(addDays(new Date(), 7), 'yyyy-MM-dd'),
  });

  // Load demo data
  useEffect(() => {
    const demoAssociates: Associate[] = [
      { id: '1', name: 'Sarah Johnson', email: 'sarah.j@company.com', department: 'Marketing', active: true },
      { id: '2', name: 'Mike Chen', email: 'mike.c@company.com', department: 'Engineering', active: true },
      { id: '3', name: 'Emily Rodriguez', email: 'emily.r@company.com', department: 'Sales', active: true },
      { id: '4', name: 'James Wilson', email: 'james.w@company.com', department: 'Operations', active: true },
    ];
    setAssociates(demoAssociates);

    const demoSchedules: Schedule[] = [
      {
        id: '1',
        taskTemplate: 'Weekly Sales Report',
        description: 'Compile and submit weekly sales metrics',
        assignees: ['3'],
        frequency: 'weekly',
        time: '09:00',
        nextRun: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
        active: true,
      },
      {
        id: '2',
        taskTemplate: 'Daily Standup Summary',
        description: 'Submit daily progress update',
        assignees: ['2', '4'],
        frequency: 'daily',
        time: '17:00',
        nextRun: format(new Date(), 'yyyy-MM-dd'),
        active: true,
      },
    ];
    setSchedules(demoSchedules);

    const demoTasks: WorkTask[] = [
      {
        id: '1',
        title: 'Q4 Marketing Campaign Plan',
        description: 'Develop comprehensive marketing strategy for Q4',
        assignedTo: ['1'],
        dueDate: format(addDays(new Date(), 14), 'yyyy-MM-dd'),
        status: 'sent',
        createdAt: format(new Date(), 'yyyy-MM-dd'),
      },
      {
        id: '2',
        title: 'System Performance Audit',
        description: 'Review and optimize system performance metrics',
        assignedTo: ['2'],
        dueDate: format(addDays(new Date(), 7), 'yyyy-MM-dd'),
        status: 'sent',
        createdAt: format(new Date(), 'yyyy-MM-dd'),
      },
    ];
    setTasks(demoTasks);
  }, []);

  const addAssociate = () => {
    if (newAssociate.name && newAssociate.email) {
      const associate: Associate = {
        id: Date.now().toString(),
        ...newAssociate,
        active: true,
      };
      setAssociates([...associates, associate]);
      setNewAssociate({ name: '', email: '', department: '' });
      setShowAssociateForm(false);
    }
  };

  const addSchedule = () => {
    if (newSchedule.taskTemplate && newSchedule.assignees.length > 0) {
      const calculateNextRun = () => {
        const now = new Date();
        switch (newSchedule.frequency) {
          case 'daily':
            return format(addDays(now, 1), 'yyyy-MM-dd');
          case 'weekly':
            return format(addWeeks(now, 1), 'yyyy-MM-dd');
          case 'biweekly':
            return format(addWeeks(now, 2), 'yyyy-MM-dd');
          case 'monthly':
            return format(addMonths(now, 1), 'yyyy-MM-dd');
          default:
            return format(addWeeks(now, 1), 'yyyy-MM-dd');
        }
      };

      const schedule: Schedule = {
        id: Date.now().toString(),
        ...newSchedule,
        nextRun: calculateNextRun(),
        active: true,
      };
      setSchedules([...schedules, schedule]);
      setNewSchedule({
        taskTemplate: '',
        description: '',
        assignees: [],
        frequency: 'weekly',
        time: '09:00',
      });
      setShowScheduleForm(false);
    }
  };

  const addTask = () => {
    if (newTask.title && newTask.assignedTo.length > 0) {
      const task: WorkTask = {
        id: Date.now().toString(),
        ...newTask,
        status: 'pending',
        createdAt: format(new Date(), 'yyyy-MM-dd'),
      };
      setTasks([...tasks, task]);
      setNewTask({
        title: '',
        description: '',
        assignedTo: [],
        dueDate: format(addDays(new Date(), 7), 'yyyy-MM-dd'),
      });
      setShowTaskForm(false);
    }
  };

  const sendTask = (taskId: string) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, status: 'sent' } : task
    ));
  };

  const toggleSchedule = (scheduleId: string) => {
    setSchedules(schedules.map(schedule =>
      schedule.id === scheduleId ? { ...schedule, active: !schedule.active } : schedule
    ));
  };

  const deleteAssociate = (id: string) => {
    setAssociates(associates.filter(a => a.id !== id));
  };

  const deleteSchedule = (id: string) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const getAssociateName = (id: string) => {
    return associates.find(a => a.id === id)?.name || 'Unknown';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Work Scheduler</h1>
                <p className="text-sm text-gray-500">Automated Work Distribution System</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'dashboard'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('associates')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'associates'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Associates
            </button>
            <button
              onClick={() => setActiveTab('schedules')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'schedules'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Schedules
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'tasks'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Tasks
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Associates</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{associates.filter(a => a.active).length}</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Active Schedules</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{schedules.filter(s => s.active).length}</p>
                  </div>
                  <div className="bg-purple-100 p-3 rounded-full">
                    <Calendar className="w-8 h-8 text-purple-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Pending Tasks</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{tasks.filter(t => t.status === 'pending').length}</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-full">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Upcoming Scheduled Tasks</h2>
              <div className="space-y-3">
                {schedules.filter(s => s.active).slice(0, 5).map((schedule) => (
                  <div key={schedule.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{schedule.taskTemplate}</h3>
                      <p className="text-sm text-gray-600 mt-1">{schedule.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          Next run: {format(parseISO(schedule.nextRun), 'MMM dd, yyyy')}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {schedule.time}
                        </span>
                        <span className="flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          {schedule.assignees.length} assignee(s)
                        </span>
                      </div>
                    </div>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                      {schedule.frequency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Associates Tab */}
        {activeTab === 'associates' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Associates</h2>
              <button
                onClick={() => setShowAssociateForm(!showAssociateForm)}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Add Associate</span>
              </button>
            </div>

            {showAssociateForm && (
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">New Associate</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Name"
                    value={newAssociate.name}
                    onChange={(e) => setNewAssociate({ ...newAssociate, name: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={newAssociate.email}
                    onChange={(e) => setNewAssociate({ ...newAssociate, email: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Department"
                    value={newAssociate.department}
                    onChange={(e) => setNewAssociate({ ...newAssociate, department: e.target.value })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex justify-end space-x-3 mt-4">
                  <button
                    onClick={() => setShowAssociateForm(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={addAssociate}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Add Associate
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {associates.map((associate) => (
                <div key={associate.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{associate.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{associate.email}</p>
                      <p className="text-sm text-gray-500 mt-1">{associate.department}</p>
                      <span className={`inline-block mt-3 px-3 py-1 text-xs font-medium rounded-full ${
                        associate.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {associate.active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <button
                      onClick={() => deleteAssociate(associate.id)}
                      className="text-red-600 hover:text-red-800 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Schedules Tab */}
        {activeTab === 'schedules' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Automated Schedules</h2>
              <button
                onClick={() => setShowScheduleForm(!showScheduleForm)}
                className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Create Schedule</span>
              </button>
            </div>

            {showScheduleForm && (
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">New Schedule</h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Task Template Name"
                    value={newSchedule.taskTemplate}
                    onChange={(e) => setNewSchedule({ ...newSchedule, taskTemplate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <textarea
                    placeholder="Description"
                    value={newSchedule.description}
                    onChange={(e) => setNewSchedule({ ...newSchedule, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    rows={3}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                      value={newSchedule.frequency}
                      onChange={(e) => setNewSchedule({ ...newSchedule, frequency: e.target.value as any })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="biweekly">Bi-weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                    <input
                      type="time"
                      value={newSchedule.time}
                      onChange={(e) => setNewSchedule({ ...newSchedule, time: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assign to:</label>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {associates.map((associate) => (
                        <label key={associate.id} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={newSchedule.assignees.includes(associate.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNewSchedule({
                                  ...newSchedule,
                                  assignees: [...newSchedule.assignees, associate.id]
                                });
                              } else {
                                setNewSchedule({
                                  ...newSchedule,
                                  assignees: newSchedule.assignees.filter(id => id !== associate.id)
                                });
                              }
                            }}
                            className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                          />
                          <span className="text-sm text-gray-700">{associate.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-4">
                  <button
                    onClick={() => setShowScheduleForm(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={addSchedule}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Create Schedule
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {schedules.map((schedule) => (
                <div key={schedule.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg font-semibold text-gray-900">{schedule.taskTemplate}</h3>
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          schedule.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {schedule.active ? 'Active' : 'Paused'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">{schedule.description}</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                        <div>
                          <p className="text-xs text-gray-500">Frequency</p>
                          <p className="text-sm font-medium text-gray-900 capitalize">{schedule.frequency}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Time</p>
                          <p className="text-sm font-medium text-gray-900">{schedule.time}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Next Run</p>
                          <p className="text-sm font-medium text-gray-900">{format(parseISO(schedule.nextRun), 'MMM dd')}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Assignees</p>
                          <p className="text-sm font-medium text-gray-900">{schedule.assignees.length} people</p>
                        </div>
                      </div>
                      <div className="mt-3">
                        <p className="text-xs text-gray-500 mb-1">Assigned to:</p>
                        <div className="flex flex-wrap gap-2">
                          {schedule.assignees.map(id => (
                            <span key={id} className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                              {getAssociateName(id)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => toggleSchedule(schedule.id)}
                        className={`px-3 py-2 rounded-lg transition-colors ${
                          schedule.active
                            ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                            : 'bg-green-100 text-green-800 hover:bg-green-200'
                        }`}
                      >
                        {schedule.active ? 'Pause' : 'Activate'}
                      </button>
                      <button
                        onClick={() => deleteSchedule(schedule.id)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Work Tasks</h2>
              <button
                onClick={() => setShowTaskForm(!showTaskForm)}
                className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Create Task</span>
              </button>
            </div>

            {showTaskForm && (
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">New Task</h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Task Title"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <textarea
                    placeholder="Task Description"
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={3}
                  />
                  <input
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assign to:</label>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {associates.map((associate) => (
                        <label key={associate.id} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={newTask.assignedTo.includes(associate.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNewTask({
                                  ...newTask,
                                  assignedTo: [...newTask.assignedTo, associate.id]
                                });
                              } else {
                                setNewTask({
                                  ...newTask,
                                  assignedTo: newTask.assignedTo.filter(id => id !== associate.id)
                                });
                              }
                            }}
                            className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                          />
                          <span className="text-sm text-gray-700">{associate.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-4">
                  <button
                    onClick={() => setShowTaskForm(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={addTask}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Create Task
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {tasks.map((task) => (
                <div key={task.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          task.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : task.status === 'sent'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {task.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">{task.description}</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                        <div>
                          <p className="text-xs text-gray-500">Created</p>
                          <p className="text-sm font-medium text-gray-900">{format(parseISO(task.createdAt), 'MMM dd, yyyy')}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Due Date</p>
                          <p className="text-sm font-medium text-gray-900">{format(parseISO(task.dueDate), 'MMM dd, yyyy')}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Assignees</p>
                          <p className="text-sm font-medium text-gray-900">{task.assignedTo.length} people</p>
                        </div>
                      </div>
                      <div className="mt-3">
                        <p className="text-xs text-gray-500 mb-1">Assigned to:</p>
                        <div className="flex flex-wrap gap-2">
                          {task.assignedTo.map(id => (
                            <span key={id} className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded">
                              {getAssociateName(id)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {task.status === 'pending' && (
                        <button
                          onClick={() => sendTask(task.id)}
                          className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <Send className="w-4 h-4" />
                          <span>Send</span>
                        </button>
                      )}
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
