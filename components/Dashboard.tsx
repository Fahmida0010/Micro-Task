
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

interface DashboardProps {
  user: {
    name: string;
    role: 'worker' | 'buyer' | 'admin';
    coins: number;
    photoUrl: string;
    email?: string;
  };
}

interface UserTask {
  id: string;
  title: string;
  detail: string;
  required_workers: number;
  payable_amount: number;
  completion_date: string;
  submission_info: string;
  image_url: string;
  status: 'active' | 'completed';
  buyer_name: string;
  buyer_email: string;
}

interface Submission {
  id: string;
  worker_name: string;
  worker_email: string;
  task_title: string;
  task_id: string;
  payable_amount: number;
  status: 'pending' | 'approve' | 'rejected';
  detail: string;
  buyer_name: string;
  buyer_email: string;
  current_date: string;
}

interface PaymentRecord {
  id: string;
  amount: number;
  coins: number;
  date: string;
  method: string;
}

interface WithdrawalRequest {
  id: string;
  worker_name: string;
  worker_email: string;
  withdrawal_coin: number;
  withdrawal_amount: number;
  payment_system: string;
  account_number: string;
  withdraw_date: string;
  status: 'pending' | 'completed';
}

const Dashboard: React.FC<DashboardProps> = ({ user: initialUser }) => {
  const [user, setUser] = useState(initialUser);
  const [activeTab, setActiveTab] = useState('Home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showModal, setShowModal] = useState<{ type: 'view' | 'edit'; data: any } | null>(null);
  const [selectedTask, setSelectedTask] = useState<UserTask | null>(null);

  // DATA STATES
  const [myTasks, setMyTasks] = useState<UserTask[]>([
    {
      id: 't1',
      title: 'Watch YouTube Video and Comment',
      detail: 'Watch the full video, like it, and leave a meaningful comment.',
      required_workers: 10,
      payable_amount: 50,
      completion_date: '2025-05-20',
      submission_info: 'Screenshot of comment',
      image_url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=400',
      status: 'active',
      buyer_name: 'TechReviews Inc',
      buyer_email: 'buyer@tech.com'
    }
  ]);

  const [submissions, setSubmissions] = useState<Submission[]>([
    { 
      id: 's1', 
      worker_name: 'John Smith', 
      worker_email: 'john@demo.com', 
      task_title: 'Watch YouTube Video and Comment', 
      task_id: 't1', 
      payable_amount: 50, 
      status: 'pending', 
      detail: 'Watched and commented from @johnny_tech.', 
      buyer_name: initialUser.name, 
      buyer_email: initialUser.email || 'buyer@demo.com', 
      current_date: '2025-04-12' 
    }
  ]);

  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>([]);
  const [paymentHistory, setPaymentHistory] = useState<PaymentRecord[]>([]);

  const navItems = {
    worker: [
      { id: 'Home', icon: <Home /> },
      { id: 'TaskList', icon: <List /> },
      { id: 'My Submissions', icon: <Send /> },
      { id: 'Approved Submissions', icon: <CheckCircle2 /> },
      { id: 'Withdrawals', icon: <Wallet /> },
    ],
    buyer: [
      { id: 'Home', icon: <Home /> },
      { id: 'Task To Review', icon: <Eye /> },
      { id: 'Add new Tasks', icon: <PlusSquare /> },
      { id: 'My Task’s', icon: <Layout /> },
      { id: 'Purchase Coin', icon: <CreditCard /> },
      { id: 'Payment history', icon: <History /> },
    ],
    admin: [
      { id: 'Home', icon: <Home /> },
      { id: 'Manage Users', icon: <Users /> },
      { id: 'Manage Task', icon: <Settings /> },
    ]
  };

  const currentNav = navItems[user.role];

  const updateBalance = (amount: number) => {
    const newCoins = user.coins + amount;
    setUser({ ...user, coins: newCoins });
    localStorage.setItem('user-coins', newCoins.toString());
  };

  // HANDLERS
  const handleTaskSubmission = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedTask) return;
    const formData = new FormData(e.currentTarget);
    const newSub: Submission = {
      id: `SUB-${Date.now()}`,
      worker_name: user.name,
      worker_email: user.email || 'worker@demo.com',
      task_title: selectedTask.title,
      task_id: selectedTask.id,
      payable_amount: selectedTask.payable_amount,
      status: 'pending',
      detail: formData.get('submission_Details') as string,
      buyer_name: selectedTask.buyer_name,
      buyer_email: selectedTask.buyer_email,
      current_date: new Date().toISOString().split('T')[0]
    };
    setSubmissions([newSub, ...submissions]);
    alert("Submitted!");
    setSelectedTask(null);
    setActiveTab('My Submissions');
  };

  const handleReviewAction = (subId: string, action: 'approve' | 'rejected') => {
    const sub = submissions.find(s => s.id === subId);
    if (!sub) return;

    if (action === 'approve') {
      alert(`Submission approved. Worker receives ${sub.payable_amount} coins.`);
    } else {
      setMyTasks(myTasks.map(t => t.id === sub.task_id ? { ...t, required_workers: t.required_workers + 1 } : t));
      alert("Rejected. Slot added back to campaign.");
    }
    setSubmissions(submissions.map(s => s.id === subId ? { ...s, status: action } : s));
    setShowModal(null);
  };

  const handleAddNewTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const workers = parseInt(formData.get('required_workers') as string);
    const pay = parseInt(formData.get('payable_amount') as string);
    const total = workers * pay;

    if (total > user.coins) {
      alert("Insufficient coins!");
      setActiveTab('Purchase Coin');
      return;
    }

    const newTask: UserTask = {
      id: `TASK-${Date.now()}`,
      title: formData.get('task_title') as string,
      detail: formData.get('task_detail') as string,
      required_workers: workers,
      payable_amount: pay,
      completion_date: formData.get('completion_date') as string,
      submission_info: formData.get('submission_info') as string,
      image_url: formData.get('task_image_url') as string || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400',
      status: 'active',
      buyer_name: user.name,
      buyer_email: user.email || 'buyer@demo.com'
    };

    setMyTasks([newTask, ...myTasks]);
    updateBalance(-total);
    alert("Campaign Launched!");
    setActiveTab('My Task’s');
  };

  const handlePurchase = (usd: number, coins: number) => {
    const newRecord: PaymentRecord = {
      id: `PAY-${Date.now()}`,
      amount: usd,
      coins: coins,
      date: new Date().toISOString().split('T')[0],
      method: 'Stripe'
    };
    setPaymentHistory([newRecord, ...paymentHistory]);
    updateBalance(coins);
    alert(`Success! ${coins} coins added.`);
    setActiveTab('Payment history');
  };

  const renderContent = () => {
    if (selectedTask) {
      return (
        <div className="space-y-8 animate-in fade-in slide-in-from-left-4">
          <button onClick={() => setSelectedTask(null)} className="flex items-center space-x-2 text-indigo-600 font-bold hover:bg-indigo-50 px-4 py-2 rounded-xl transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Task List</span>
          </button>
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden p-8 lg:p-12">
            <h2 className="text-3xl font-black text-slate-900 mb-6">{selectedTask.title}</h2>
            <p className="text-slate-600 mb-8">{selectedTask.detail}</p>
            <form onSubmit={handleTaskSubmission} className="space-y-6">
              <textarea name="submission_Details" required rows={4} className="w-full p-6 bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-100 outline-none" placeholder="Paste proof here..." />
              <button type="submit" className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-lg">Submit Work</button>
            </form>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'Home':
        const stats = user.role === 'worker' ? [
          { label: 'Submissions', value: submissions.length, icon: <FileText />, color: 'bg-indigo-500' },
          { label: 'Pending', value: submissions.filter(s => s.status === 'pending').length, icon: <Clock />, color: 'bg-amber-500' },
          { label: 'Total Earnings', value: `${submissions.filter(s => s.status === 'approve').reduce((sum, s) => sum + s.payable_amount, 0)} Coins`, icon: <Coins />, color: 'bg-emerald-500' },
        ] : [
          { label: 'Total Campaigns', value: myTasks.length, icon: <Layout />, color: 'bg-indigo-500' },
          { label: 'Reviews Needed', value: submissions.filter(s => s.status === 'pending').length, icon: <Eye />, color: 'bg-amber-500' },
          { label: 'Total Spent', value: `$${paymentHistory.reduce((sum, p) => sum + p.amount, 0)}`, icon: <DollarSign />, color: 'bg-rose-500' },
        ];

        return (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-slate-900 to-indigo-900 rounded-[3rem] p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl font-black mb-4">Welcome back, {user.name}</h2>
                <p className="text-indigo-100/70 max-w-xl text-lg">Manage your {user.role === 'buyer' ? 'campaigns' : 'earnings'} and track your progress in real-time.</p>
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px]"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center space-x-6">
                  <div className={`p-5 rounded-2xl text-white ${stat.color}`}>{stat.icon}</div>
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-wider">{stat.label}</p>
                    <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'TaskList':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {myTasks.filter(t => t.required_workers > 0).map(task => (
              <div key={task.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden flex flex-col hover:y-[-4px] transition-all">
                <div className="h-40 bg-slate-200"><img src={task.image_url} className="w-full h-full object-cover" /></div>
                <div className="p-6 space-y-4 flex-grow flex flex-col">
                  <h3 className="font-black text-slate-800 line-clamp-2">{task.title}</h3>
                  <div className="text-xs text-slate-400 space-y-1">
                    <p>Buyer: {task.buyer_name}</p>
                    <p>Slots: {task.required_workers}</p>
                  </div>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="font-black text-indigo-600">{task.payable_amount} Coins</span>
                    <button onClick={() => setSelectedTask(task)} className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold">Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'Task To Review':
        const pending = submissions.filter(s => s.status === 'pending');
        return (
          <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden">
            <table className="w-full text-left">
              <thead><tr className="bg-slate-50 text-[10px] font-black uppercase text-slate-400"><th className="px-8 py-5">Worker</th><th className="px-8 py-5">Task</th><th className="px-8 py-5">Reward</th><th className="px-8 py-5 text-right">Action</th></tr></thead>
              <tbody className="divide-y divide-slate-50">
                {pending.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50/30">
                    <td className="px-8 py-5 font-bold text-slate-700">{s.worker_name}</td>
                    <td className="px-8 py-5 text-slate-500 text-sm">{s.task_title}</td>
                    <td className="px-8 py-5 text-indigo-600 font-black">{s.payable_amount} Coins</td>
                    <td className="px-8 py-5 text-right space-x-2">
                      <button onClick={() => setShowModal({ type: 'view', data: s })} className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Eye className="w-4 h-4" /></button>
                      <button onClick={() => handleReviewAction(s.id, 'approve')} className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><CheckCircle2 className="w-4 h-4" /></button>
                      <button onClick={() => handleReviewAction(s.id, 'rejected')} className="p-2 bg-rose-50 text-rose-600 rounded-lg"><XCircle className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'Add new Tasks':
        return (
          <div className="max-w-3xl mx-auto bg-white p-8 sm:p-12 rounded-[3rem] border border-slate-100 shadow-2xl">
            <h2 className="text-2xl font-black mb-8 text-slate-900">Create Campaign</h2>
            <form onSubmit={handleAddNewTask} className="space-y-6">
              <input name="task_title" required placeholder="Task Title" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none" />
              <div className="grid grid-cols-2 gap-4">
                <input name="required_workers" type="number" required placeholder="Workers Count" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none" />
                <input name="payable_amount" type="number" required placeholder="Reward/Slot" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none" />
              </div>
              <input name="completion_date" type="date" required className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none" />
              <textarea name="submission_info" required placeholder="Submission Proof Required..." className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none h-24" />
              <button type="submit" className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-lg">Launch Campaign</button>
            </form>
          </div>
        );

      case 'My Task’s':
        return (
          <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead><tr className="bg-slate-50 text-[10px] font-black uppercase text-slate-400"><th className="px-8 py-5">Campaign</th><th className="px-8 py-5 text-center">Remaining</th><th className="px-8 py-5 text-right">Reward</th></tr></thead>
              <tbody className="divide-y divide-slate-50">
                {myTasks.map(t => (
                  <tr key={t.id} className="group">
                    <td className="px-8 py-5"><p className="font-bold text-slate-800">{t.title}</p></td>
                    <td className="px-8 py-5 text-center font-bold text-slate-500">{t.required_workers}</td>
                    <td className="px-8 py-5 text-right font-black text-indigo-600">{t.payable_amount} Coins</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'Purchase Coin':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{c:10, p:1}, {c:150, p:10}, {c:500, p:20}, {c:1000, p:35}].map((pkg, i) => (
              <div key={i} onClick={() => handlePurchase(pkg.p, pkg.c)} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl text-center group cursor-pointer hover:y-[-5px] transition-all">
                <Coins className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-3xl font-black text-slate-900 mb-1">{pkg.c}</h3>
                <p className="text-xs font-black text-slate-400 uppercase mb-4">Coins</p>
                <div className="text-2xl font-black text-indigo-600">${pkg.p}</div>
                <button className="mt-6 w-full bg-slate-900 text-white py-3 rounded-2xl font-bold group-hover:bg-indigo-600 transition-colors">Buy</button>
              </div>
            ))}
          </div>
        );

      case 'Withdrawals':
        const [coinInput, setCoinInput] = useState('');
        const usdVal = (parseInt(coinInput) || 0) / 20;
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-indigo-600 p-10 rounded-[3rem] text-white shadow-2xl">
              <h3 className="text-sm font-black uppercase tracking-widest opacity-60 mb-8">Worker Wallet</h3>
              <div className="text-6xl font-black mb-2">{user.coins}</div>
              <p className="font-bold opacity-80 mb-8 text-xl">Total Coins Available</p>
              <div className="flex justify-between items-center pt-8 border-t border-white/20">
                <div><p className="text-xs font-bold opacity-60">USD Value</p><p className="text-2xl font-black">${(user.coins/20).toFixed(2)}</p></div>
                <div><p className="text-xs font-bold opacity-60">Threshold</p><p className="text-lg font-black">200 Coins ($10)</p></div>
              </div>
            </div>
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl">
              <h3 className="text-2xl font-black mb-8">Withdraw Request</h3>
              <form onSubmit={(e) => { e.preventDefault(); alert("Request submitted!"); }} className="space-y-6">
                <input type="number" value={coinInput} onChange={e => setCoinInput(e.target.value)} placeholder="Coins to withdraw" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none" />
                <div className="p-4 bg-slate-100 rounded-2xl font-black text-slate-400">Equivalent: ${usdVal.toFixed(2)}</div>
                <button disabled={user.coins < 200} className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl disabled:opacity-30">Process Payout</button>
              </form>
            </div>
          </div>
        );

      case 'My Submissions':
      case 'Approved Submissions':
        const filteredSubs = activeTab === 'Approved Submissions' ? submissions.filter(s => s.status === 'approve') : submissions;
        return (
          <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden">
            <table className="w-full text-left">
              <thead><tr className="bg-slate-50 text-[10px] font-black uppercase text-slate-400"><th className="px-8 py-5">Task</th><th className="px-8 py-5">Buyer</th><th className="px-8 py-5">Amount</th><th className="px-8 py-5 text-right">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-50">
                {filteredSubs.map(s => (
                  <tr key={s.id}>
                    <td className="px-8 py-5 font-bold text-slate-800">{s.task_title}</td>
                    <td className="px-8 py-5 text-slate-500 text-sm">{s.buyer_name}</td>
                    <td className="px-8 py-5 font-black text-indigo-600">{s.payable_amount} Coins</td>
                    <td className="px-8 py-5 text-right uppercase text-[10px] font-black">
                      <span className={`px-3 py-1 rounded-full ${s.status === 'approve' ? 'bg-emerald-100 text-emerald-700' : s.status === 'rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>{s.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      default:
        return <div className="p-20 text-center text-slate-400 font-bold italic">Page under development...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pt-20">
      <header className="fixed top-0 left-0 right-0 h-20 bg-white border-b border-slate-100 px-4 sm:px-8 flex items-center justify-between z-50">
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-600 p-2 rounded-xl"><Coins className="w-6 h-6 text-white" /></div>
          <span className="text-xl font-black text-indigo-900 hidden sm:block">MicroTask<span className="text-indigo-500">Pro</span></span>
        </div>
        <div className="flex items-center bg-slate-50 px-4 py-2 rounded-full border border-slate-100 space-x-4">
          <div className="flex items-center space-x-2"><Coins className="w-4 h-4 text-indigo-600" /><span className="font-black text-sm">{user.coins}</span></div>
          <div className="h-6 w-px bg-slate-200" />
          <div className="flex items-center space-x-3"><p className="text-xs font-black text-slate-900">{user.name}</p><img src={user.photoUrl} className="w-10 h-10 rounded-full border-2 border-white ring-1 ring-slate-100" /></div>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2.5 bg-slate-50 text-slate-400 lg:hidden rounded-xl">
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      <div className="flex flex-1">
        <aside className={`fixed lg:sticky top-20 left-0 h-[calc(100vh-80px)] bg-white border-r border-slate-100 z-40 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-0 -translate-x-full lg:w-20 lg:translate-x-0'}`}>
          <div className="p-4 space-y-2">
            {currentNav.map(item => (
              <button key={item.id} onClick={() => { setActiveTab(item.id); setSelectedTask(null); setIsSidebarOpen(false); }} className={`w-full flex items-center p-3.5 rounded-2xl transition-all ${activeTab === item.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'}`}>
                <div className="w-5 h-5">{item.icon}</div>
                <span className={`ml-3 font-bold text-sm overflow-hidden whitespace-nowrap ${!isSidebarOpen && 'lg:hidden'}`}>{item.id}</span>
              </button>
            ))}
            <button onClick={() => window.location.reload()} className="w-full flex items-center p-3.5 text-rose-500 hover:bg-rose-50 rounded-2xl mt-10 transition-colors">
              <LogOut className="w-5 h-5" /><span className={`ml-3 font-bold text-sm ${!isSidebarOpen && 'lg:hidden'}`}>Logout</span>
            </button>
          </div>
        </aside>
        <main className="flex-1 p-6 lg:p-10 w-full overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab + (selectedTask ? '-details' : '')} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }}>
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 relative">
            <button onClick={() => setShowModal(null)} className="absolute top-6 right-6 text-slate-400"><X /></button>
            <h3 className="text-2xl font-black mb-6">Review Proof</h3>
            <div className="p-6 bg-slate-50 rounded-2xl mb-8 italic text-slate-600 leading-relaxed border border-slate-100 shadow-inner">"{(showModal.data as Submission).detail}"</div>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => handleReviewAction((showModal.data as Submission).id, 'approve')} className="bg-emerald-600 text-white font-black py-4 rounded-2xl shadow-lg hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2"><CheckCircle2 className="w-5 h-5" /><span>Approve</span></button>
              <button onClick={() => handleReviewAction((showModal.data as Submission).id, 'rejected')} className="bg-rose-600 text-white font-black py-4 rounded-2xl shadow-lg hover:bg-rose-700 transition-colors flex items-center justify-center space-x-2"><XCircle className="w-5 h-5" /><span>Reject</span></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
