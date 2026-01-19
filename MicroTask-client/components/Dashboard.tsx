
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, List, Send, Wallet, PlusSquare, Layout, 
  CreditCard, History, Users, Settings, Bell, 
  Menu, X, Coins, LogOut, Search, CheckCircle, 
  Clock, Briefcase, ChevronRight, AlertCircle, 
  Trash2, Edit3, Eye, CheckCircle2, XCircle,
  ArrowUpRight, DollarSign, Calendar, Info, ShieldCheck,
  FileText, ExternalLink, ArrowLeft, Banknote, Zap
} from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

interface DashboardProps {
  user: {
    name: string;
    role: 'worker' | 'buyer' | 'admin';
    coins: number;
    photoUrl: string;
    email: string;
  };
}

const Dashboard: React.FC<DashboardProps> = ({ user: authUser }) => {
  const [user, setUser] = useState(authUser);
  const [activeTab, setActiveTab] = useState('Home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showModal, setShowModal] = useState<{ type: 'view' | 'edit'; data: any } | null>(null);
  const [selectedTask, setSelectedTask] = useState<any>(null);

  const [tasks, setTasks] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);

  const navItems = {
    worker: [
      { id: 'Home', icon: <Home className="w-5 h-5" />, label: 'Home' },
      { id: 'TaskList', icon: <List className="w-5 h-5" />, label: 'Available Tasks' },
      { id: 'My Submissions', icon: <Send className="w-5 h-5" />, label: 'My Submissions' },
      { id: 'Approved Submissions', icon: <CheckCircle2 className="w-5 h-5" />, label: 'Withdrawals' },
      { id: 'Withdrawals', icon: <Wallet className="w-5 h-5" />, label: 'Cash Out' },
    ],
    buyer: [
      { id: 'Home', icon: <Home className="w-5 h-5" />, label: 'Home' },
      { id: 'Task To Review', icon: <Eye className="w-5 h-5" />, label: 'Review Tasks' },
      { id: 'Add new Tasks', icon: <PlusSquare className="w-5 h-5" />, label: 'Create Task' },
      { id: 'My Task’s', icon: <Layout className="w-5 h-5" />, label: 'My Campaigns' },
      { id: 'Purchase Coin', icon: <CreditCard className="w-5 h-5" />, label: 'Buy Coins' },
      { id: 'Payment history', icon: <History className="w-5 h-5" />, label: 'Payments' },
    ],
    admin: [
      { id: 'Home', icon: <Home className="w-5 h-5" />, label: 'Home' },
      { id: 'Manage Users', icon: <Users className="w-5 h-5" />, label: 'Users' },
      { id: 'Manage Task', icon: <Settings className="w-5 h-5" />, label: 'Tasks' },
    ]
  };

  useEffect(() => {
    fetchUserData();
    fetchData();
  }, [activeTab]);

  const fetchUserData = async () => {
    try {
      const res = await fetch(`${API_BASE}/users/${user.email}`);
      const data = await res.json();
      if (data) setUser(data);
    } catch (e) { console.error("User fetch failed", e); }
  };

  const fetchData = async () => {
    try {
      if (activeTab === 'TaskList') {
        const res = await fetch(`${API_BASE}/tasks`);
        setTasks(await res.json());
      } else if (activeTab === 'My Task’s' || activeTab === 'Home' && user.role === 'buyer') {
        const res = await fetch(`${API_BASE}/tasks/buyer/${user.email}`);
        setTasks(await res.json());
      }
      
      if (activeTab === 'My Submissions' || activeTab === 'Approved Submissions' || activeTab === 'Home' && user.role === 'worker') {
        const res = await fetch(`${API_BASE}/submissions/worker/${user.email}`);
        setSubmissions(await res.json());
      }

      if (activeTab === 'Task To Review') {
        const res = await fetch(`${API_BASE}/submissions/buyer/${user.email}`);
        setSubmissions(await res.json());
      }
    } catch (e) { console.error("Data fetch failed", e); }
  };

  const handleTaskSubmission = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const subData = {
      task_id: selectedTask._id,
      task_title: selectedTask.title,
      payable_amount: selectedTask.payable_amount,
      worker_email: user.email,
      worker_name: user.name,
      buyer_email: selectedTask.buyer_email,
      buyer_name: selectedTask.buyer_name,
      submission_details: formData.get('submission_Details')
    };

    try {
      const res = await fetch(`${API_BASE}/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subData)
      });
      if (!res.ok) throw new Error();
      alert("Work submitted for review!");
      setSelectedTask(null);
      setActiveTab('My Submissions');
    } catch (e) { alert("Submission failed. Ensure server is running."); }
  };

  const handleReviewAction = async (subId: string, status: 'approve' | 'rejected') => {
    try {
      await fetch(`${API_BASE}/submissions/${subId}/review`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      alert(`Work ${status}!`);
      fetchData();
      fetchUserData();
      setShowModal(null);
    } catch (e) { alert("Review failed"); }
  };

  // Fix: Added handleAddNewTask function to create new tasks and sync with the backend
  const handleAddNewTask = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const workers = parseInt(formData.get('required_workers') as string);
    const pay = parseInt(formData.get('payable_amount') as string);
    const total = workers * pay;

    if (total > user.coins) {
      alert("Insufficient coins! Please purchase more coins.");
      setActiveTab('Purchase Coin');
      return;
    }

    const newTaskData = {
      title: formData.get('task_title'),
      detail: formData.get('task_detail'),
      required_workers: workers,
      payable_amount: pay,
      buyer_name: user.name,
      buyer_email: user.email,
      completion_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      submission_info: 'Proof required',
      image_url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400'
    };

    try {
      const res = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTaskData)
      });
      if (!res.ok) throw new Error('Failed to create campaign');
      
      alert("Campaign Launched!");
      fetchData();
      fetchUserData();
      setActiveTab('My Task’s');
    } catch (e) {
      alert("Failed to launch campaign. Check connection to server.");
    }
  };

  const renderContent = () => {
    if (selectedTask) {
      return (
        <div className="space-y-6 animate-in fade-in zoom-in-95">
          <button onClick={() => setSelectedTask(null)} className="flex items-center space-x-2 text-indigo-600 font-bold bg-indigo-50 px-5 py-3 rounded-2xl">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Tasks</span>
          </button>
          <div className="bg-white rounded-[2rem] shadow-xl p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">{selectedTask.title}</h2>
            <div className="bg-slate-50 p-6 rounded-2xl mb-8 border border-slate-100">
              <p className="text-slate-600 leading-relaxed font-medium">{selectedTask.detail}</p>
            </div>
            <form onSubmit={handleTaskSubmission} className="space-y-6">
              <label className="block text-sm font-black text-slate-400 uppercase">Your Submission Proof</label>
              <textarea name="submission_Details" required rows={5} className="w-full p-5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none" placeholder="Provide link or details here..." />
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl shadow-lg transition-all">Submit Work</button>
            </form>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'Home':
        const stats = user.role === 'worker' ? [
          { label: 'Total Submissions', value: submissions.length, icon: <FileText />, color: 'bg-indigo-500' },
          { label: 'Under Review', value: submissions.filter(s => s.status === 'pending').length, icon: <Clock />, color: 'bg-amber-500' },
          { label: 'Earned Coins', value: user.coins, icon: <Coins />, color: 'bg-emerald-500' },
        ] : [
          { label: 'Live Campaigns', value: tasks.length, icon: <Layout />, color: 'bg-indigo-500' },
          { label: 'Submissions to Review', value: submissions.length, icon: <Eye />, color: 'bg-amber-500' },
          { label: 'Available Balance', value: `${user.coins} Coins`, icon: <Coins />, color: 'bg-rose-500' },
        ];

        return (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <span className="inline-block px-4 py-1.5 bg-white/20 rounded-full text-xs font-bold uppercase mb-4 tracking-wider">Active {user.role} Session</span>
                <h2 className="text-3xl md:text-5xl font-black mb-4">Hello, {user.name.split(' ')[0]}!</h2>
                <p className="text-indigo-100/80 max-w-lg text-lg">You have {submissions.filter(s => s.status === 'pending').length} items pending your attention today.</p>
              </div>
              <Zap className="absolute top-10 right-10 w-32 h-32 text-white/5 -rotate-12" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center space-x-6 hover:shadow-md transition-shadow">
                  <div className={`p-4 rounded-2xl text-white ${stat.color}`}>{stat.icon}</div>
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                    <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'TaskList':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.map(task => (
              <div key={task._id} className="bg-white rounded-[2rem] border border-slate-100 shadow-lg overflow-hidden flex flex-col hover:scale-[1.02] transition-transform">
                <div className="h-44 relative">
                  <img src={task.image_url || 'https://picsum.photos/400/250?task'} className="w-full h-full object-cover" alt="Task" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-indigo-600 uppercase">Available</div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="font-black text-slate-800 text-lg mb-2 line-clamp-2">{task.title}</h3>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-6">
                    <span>Slots: {task.required_workers}</span>
                    <span className="text-indigo-500">{task.payable_amount} Coins</span>
                  </div>
                  <button onClick={() => setSelectedTask(task)} className="mt-auto w-full bg-slate-900 hover:bg-indigo-600 text-white py-3.5 rounded-xl font-bold transition-colors">Apply Task</button>
                </div>
              </div>
            ))}
          </div>
        );

      case 'Task To Review':
        return (
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-8 py-5 text-xs font-black uppercase text-slate-400 tracking-wider">Worker</th>
                    <th className="px-8 py-5 text-xs font-black uppercase text-slate-400 tracking-wider">Task Title</th>
                    <th className="px-8 py-5 text-xs font-black uppercase text-slate-400 tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {submissions.map(s => (
                    <tr key={s._id} className="hover:bg-slate-50/50">
                      <td className="px-8 py-5">
                        <div className="flex items-center space-x-3">
                           <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">{s.worker_name.charAt(0)}</div>
                           <span className="font-bold text-slate-700">{s.worker_name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-sm text-slate-500 font-medium">{s.task_title}</td>
                      <td className="px-8 py-5 text-right space-x-2">
                        <button onClick={() => setShowModal({ type: 'view', data: s })} className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all" title="View Proof"><Eye className="w-5 h-5" /></button>
                        <button onClick={() => handleReviewAction(s._id, 'approve')} className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all" title="Approve"><CheckCircle2 className="w-5 h-5" /></button>
                      </td>
                    </tr>
                  ))}
                  {submissions.length === 0 && <tr><td colSpan={3} className="p-20 text-center text-slate-400 font-medium">No submissions waiting for review.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'Add new Tasks':
        return (
          <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-2xl">
            <div className="flex items-center space-x-4 mb-10">
              <div className="p-3 bg-indigo-600 rounded-2xl text-white"><PlusSquare className="w-6 h-6" /></div>
              <h2 className="text-2xl font-black text-slate-900">New Campaign</h2>
            </div>
            <form onSubmit={handleAddNewTask} className="space-y-6">
              <input name="task_title" required placeholder="Campaign Title (e.g. Subscribe to Channel)" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-100" />
              <textarea name="task_detail" required placeholder="Full Task Instructions..." className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none h-32 focus:ring-4 focus:ring-indigo-100" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Total Workers</label>
                   <input name="required_workers" type="number" required placeholder="10" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none" />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Coins per slot</label>
                   <input name="payable_amount" type="number" required placeholder="50" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none" />
                </div>
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl hover:bg-indigo-700 transition-all">Launch Campaign</button>
            </form>
          </div>
        );

      default:
        return <div className="p-20 text-center text-slate-400 font-bold italic">This section is being synchronized with MongoDB...</div>;
    }
  };

  const currentNav = navItems[user.role];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pt-20">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 h-20 bg-white border-b border-slate-100 px-4 sm:px-8 flex items-center justify-between z-50">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-200"><Coins className="w-6 h-6 text-white" /></div>
          <span className="text-xl font-black text-indigo-900 tracking-tight">MicroTask<span className="text-indigo-500">Pro</span></span>
        </div>

        <div className="flex items-center space-x-3 md:space-x-6">
          <div className="hidden sm:flex items-center bg-indigo-50 px-4 py-2 rounded-2xl border border-indigo-100 space-x-2">
            <Coins className="w-4 h-4 text-indigo-600" />
            <span className="font-black text-sm text-indigo-700">{user.coins.toLocaleString()}</span>
          </div>
          <div className="flex items-center space-x-3 border-l pl-4 md:pl-6 border-slate-100">
             <div className="text-right hidden md:block">
               <p className="text-sm font-black text-slate-900">{user.name}</p>
               <p className="text-[10px] font-black uppercase text-indigo-500 tracking-widest">{user.role}</p>
             </div>
             <img src={user.photoUrl || 'https://picsum.photos/100'} className="w-10 h-10 rounded-full border-2 border-indigo-500 p-0.5 object-cover" alt="Profile" />
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2.5 bg-slate-50 text-slate-500 lg:hidden rounded-xl border border-slate-100">
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* SIDEBAR - Responsive with Labels */}
        <aside className={`fixed lg:sticky top-20 left-0 h-[calc(100vh-80px)] bg-white border-r border-slate-100 z-40 transition-all duration-300 ${isSidebarOpen ? 'w-full md:w-72' : 'w-0 -translate-x-full lg:w-72 lg:translate-x-0'}`}>
          <div className="p-6 space-y-2 overflow-y-auto h-full no-scrollbar">
            {currentNav.map(item => (
              <button 
                key={item.id} 
                onClick={() => { setActiveTab(item.id); setSelectedTask(null); setIsSidebarOpen(false); }} 
                className={`w-full flex items-center p-4 rounded-2xl transition-all group ${activeTab === item.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-500 hover:bg-indigo-50 hover:text-indigo-600'}`}
              >
                <div className={`mr-4 transition-transform ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>{item.icon}</div>
                <span className="font-bold text-sm tracking-tight">{item.label}</span>
                <ChevronRight className={`ml-auto w-4 h-4 opacity-0 group-hover:opacity-100 transition-all ${activeTab === item.id ? 'opacity-100' : ''}`} />
              </button>
            ))}
            
            <div className="pt-10 mt-10 border-t border-slate-50">
              <button onClick={() => window.location.reload()} className="w-full flex items-center p-4 text-rose-500 hover:bg-rose-50 rounded-2xl transition-colors group">
                <LogOut className="mr-4 w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-bold text-sm">Sign Out Session</span>
              </button>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-4 md:p-8 lg:p-12 w-full overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab + (selectedTask ? '-details' : '')} 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }} 
              transition={{ duration: 0.3 }}
              className="max-w-6xl mx-auto"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-xl rounded-[2.5rem] p-8 md:p-12 relative shadow-2xl">
            <button onClick={() => setShowModal(null)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-600"><X /></button>
            <h3 className="text-2xl font-black mb-8 text-slate-900">Submission Proof</h3>
            <div className="p-8 bg-slate-50 rounded-3xl mb-10 italic text-slate-600 leading-relaxed border border-slate-100 shadow-inner max-h-[40vh] overflow-y-auto">
              "{(showModal.data as any).submission_details}"
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button onClick={() => handleReviewAction((showModal.data as any)._id, 'approve')} className="bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 rounded-2xl shadow-lg transition-colors flex items-center justify-center space-x-2">
                 <CheckCircle2 className="w-5 h-5" />
                 <span>Approve Work</span>
              </button>
              <button onClick={() => handleReviewAction((showModal.data as any)._id, 'rejected')} className="bg-rose-600 hover:bg-rose-700 text-white font-black py-4 rounded-2xl shadow-lg transition-colors flex items-center justify-center space-x-2">
                 <XCircle className="w-5 h-5" />
                 <span>Reject Proof</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
