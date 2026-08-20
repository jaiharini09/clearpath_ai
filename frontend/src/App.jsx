import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard,
  Calendar, 
  Users, 
  MessageSquare, 
  PieChart, 
  Settings, 
  Search, 
  Bell, 
  ChevronLeft, 
  ChevronRight,
  MoreVertical,
  Phone,
  ArrowUpRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Sparkles,
  Filter,
  ShieldCheck,
  Zap,
  Bot,
  Send,
  RefreshCw,
  Sun,
  Moon,
  Check,
  X,
  Sliders,
  Play,
  Volume2,
  Database,
  Download,
  ExternalLink,
  MessageCircle,
  Activity,
  Layers,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart,
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart as RePieChart,
  Pie
} from 'recharts';

// --- Sample Seed Data ---

const initialAnalyticsData = [
  { name: 'Mon', appointments: 18, leads: 26, revenue: 14200 },
  { name: 'Tue', appointments: 24, leads: 32, revenue: 18900 },
  { name: 'Wed', appointments: 19, leads: 28, revenue: 15400 },
  { name: 'Thu', appointments: 35, leads: 42, revenue: 28500 },
  { name: 'Fri', appointments: 52, leads: 64, revenue: 42800 },
  { name: 'Sat', appointments: 78, leads: 92, revenue: 64500 },
  { name: 'Sun', appointments: 65, leads: 74, revenue: 53200 },
];

const channelData = [
  { name: 'WhatsApp Bot', value: 580, color: '#10b981' },
  { name: 'Voice AI (Twilio)', value: 340, color: '#6366f1' },
  { name: 'Web Widget', value: 160, color: '#06b6d4' },
];

const initialLeads = [
  { 
    id: 1, 
    name: 'Priya Sharma', 
    status: 'BOOKED', 
    interest: 'Bridal Makeup & Styling', 
    phone: '+91 98765 43210', 
    source: 'WhatsApp',
    time: '10 mins ago',
    value: '₹6,500',
    confidence: '98%',
    summary: 'Confirmed bridal makeup for 3 persons on Sunday 11 AM'
  },
  { 
    id: 2, 
    name: 'Rahul Verma', 
    status: 'NEW', 
    interest: 'Hair Keratin Treatment', 
    phone: '+91 91234 56789', 
    source: 'Voice AI',
    time: '25 mins ago',
    value: '₹3,200',
    confidence: '94%',
    summary: 'Inquired about pricing and weekend slot availability'
  },
  { 
    id: 3, 
    name: 'Sneha Gupta', 
    status: 'CONTACTED', 
    interest: 'Global Hair Colour + Spa', 
    phone: '+91 99887 76655', 
    source: 'WhatsApp',
    time: '1 hour ago',
    value: '₹4,800',
    confidence: '96%',
    summary: 'Shared palette catalog and requested 4 PM Friday slot'
  },
  { 
    id: 4, 
    name: 'Ananya Roy', 
    status: 'NEW', 
    interest: 'Hydra Facial & Manicure', 
    phone: '+91 98112 23344', 
    source: 'Web Widget',
    time: '2 hours ago',
    value: '₹2,500',
    confidence: '91%',
    summary: 'Looking for evening slot after 6 PM today'
  },
  { 
    id: 5, 
    name: 'Vikram Malhotra', 
    status: 'BOOKED', 
    interest: 'Beard Trim & Classic Haircut', 
    phone: '+91 97766 55443', 
    source: 'Voice AI',
    time: '3 hours ago',
    value: '₹950',
    confidence: '99%',
    summary: 'Voice bot booked for 5:30 PM with Stylist Aryan'
  }
];

const initialAppointments = [
  { id: 101, customer: 'Priya Sharma', service: 'Bridal Makeup', time: '11:00 AM', stylist: 'Meera (Master)', status: 'CONFIRMED', price: '₹6,500', channel: 'WhatsApp' },
  { id: 102, customer: 'Vikram Malhotra', service: 'Beard Trim & Haircut', time: '02:30 PM', stylist: 'Aryan', status: 'IN_PROGRESS', price: '₹950', channel: 'Voice AI' },
  { id: 103, customer: 'Ritu Kapoor', service: 'Hair Spa & Mask', time: '04:00 PM', stylist: 'Tara', status: 'CONFIRMED', price: '₹2,200', channel: 'WhatsApp' },
  { id: 104, customer: 'Amitabh Sen', service: 'Facial Deep Cleanse', time: '05:30 PM', stylist: 'Aryan', status: 'PENDING', price: '₹1,800', channel: 'Web' },
  { id: 105, customer: 'Kavita Joshi', service: 'Gel Nail Extensions', time: '07:00 PM', stylist: 'Tara', status: 'CONFIRMED', price: '₹3,000', channel: 'WhatsApp' }
];

const initialConversations = [
  {
    id: 1,
    customer: 'Priya Sharma',
    channel: 'WhatsApp',
    avatar: 'PS',
    lastTime: '10:45 AM',
    messages: [
      { sender: 'user', text: 'Hi! Do you have slots for Bridal makeup this Sunday around 11 AM?', time: '10:42 AM' },
      { sender: 'ai', text: 'Namaste Priya! Yes, our Master Stylist Meera is available at 11:00 AM this Sunday for Bridal Makeup & Styling (₹6,500). Would you like me to reserve this slot for you?', time: '10:43 AM', extracted: { service: 'Bridal Makeup', date: 'Sunday', time: '11:00 AM' } },
      { sender: 'user', text: 'Yes please lock it! My number is 9876543210.', time: '10:44 AM' },
      { sender: 'ai', text: 'Fantastic! Your appointment is confirmed for Sunday at 11:00 AM. A confirmation SMS has been dispatched.', time: '10:45 AM', confirmed: true }
    ]
  },
  {
    id: 2,
    customer: 'Rahul Verma',
    channel: 'Voice AI',
    avatar: 'RV',
    lastTime: '11:15 AM',
    duration: '1m 24s',
    messages: [
      { sender: 'user', text: '[Voice Call] Hello, what is the price for Keratin treatment and can I come this Saturday afternoon?', time: '11:14 AM' },
      { sender: 'ai', text: '[AI Receptionist] Hello Rahul! Our Keratin treatment starts at ₹3,200 including consultation and post-care wash. We have slots open at 2:00 PM and 4:30 PM this Saturday. Which one works best for you?', time: '11:14 AM' },
      { sender: 'user', text: 'Let me confirm with my schedule and call back.', time: '11:15 AM' }
    ]
  }
];

// --- Subcomponents ---

const SidebarItem = ({ icon: Icon, label, badge, pulse, active, onClick }) => (
  <div 
    className={`nav-item ${active ? 'active' : ''}`} 
    onClick={onClick}
  >
    <Icon size={19} />
    <span>{label}</span>
    {badge && <span className={`nav-badge ${pulse ? 'pulse' : ''}`}>{badge}</span>}
  </div>
);

// --- Main App Component ---

const App = () => {
  const [activeView, setActiveView] = useState('Home');
  const [theme, setTheme] = useState('dark');
  const [leads, setLeads] = useState(initialLeads);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [conversations, setConversations] = useState(initialConversations);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals & Drawers
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // AI Live Simulator State
  const [simInput, setSimInput] = useState('');
  const [simChannel, setSimChannel] = useState('WhatsApp');
  const [simChat, setSimChat] = useState([
    { sender: 'ai', text: 'Hello! I am your AI Receptionist powered by ClearPath AI. How can I assist you with your appointment today?' }
  ]);
  const [simExtractedData, setSimExtractedData] = useState(null);
  const [isSimProcessing, setIsSimProcessing] = useState(false);

  // New Booking Form State
  const [bookingForm, setBookingForm] = useState({
    customer: '',
    phone: '',
    service: 'Hair Cut & Styling',
    time: '02:00 PM',
    stylist: 'Meera (Master)',
    price: '₹1,200'
  });

  // Business Settings State
  const [settings, setSettings] = useState({
    businessName: 'GlamourStudio Salon & Spa',
    phone: '+91 98655 76670',
    address: 'Indiranagar 100ft Road, Bengaluru',
    botTone: 'Warm & Professional',
    autoConfirm: true,
    operatingHours: '10:00 AM - 09:00 PM'
  });

  // Fetch real-time backend stats if server running
  const [stats, setStats] = useState({
    total_leads: 842,
    bookings_today: 47,
    missed_calls_recovered: 156,
    conversion_rate: 68,
    estimated_revenue: '₹1,84,500'
  });

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        if (data && data.total_leads) {
          setStats(prev => ({ ...prev, ...data }));
        }
      })
      .catch(() => {
        // graceful offline fallback
      });
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSimulateMessage = (e) => {
    e.preventDefault();
    if (!simInput.trim()) return;

    const userMsg = simInput.trim();
    const newHistory = [...simChat, { sender: 'user', text: userMsg }];
    setSimChat(newHistory);
    setSimInput('');
    setIsSimProcessing(true);

    // Realistic zero-shot AI reasoning & entity extraction
    setTimeout(() => {
      let extracted = { name: 'Customer', service: 'General Inquiry', time: 'Pending' };
      let reply = "I've noted your request! Let me check the schedule.";

      const lower = userMsg.toLowerCase();
      
      // Extract service
      if (lower.includes('hair') || lower.includes('cut')) {
        extracted.service = 'Haircut & Styling';
      } else if (lower.includes('bridal') || lower.includes('makeup')) {
        extracted.service = 'Bridal Makeup';
      } else if (lower.includes('facial')) {
        extracted.service = 'Hydra Facial';
      } else if (lower.includes('spa') || lower.includes('massage')) {
        extracted.service = 'Hair & Body Spa';
      } else if (lower.includes('colour') || lower.includes('color')) {
        extracted.service = 'Global Hair Colour';
      }

      // Extract time
      if (lower.includes('tomorrow')) extracted.time = 'Tomorrow 3:00 PM';
      else if (lower.includes('sunday')) extracted.time = 'Sunday 11:00 AM';
      else if (lower.includes('saturday')) extracted.time = 'Saturday 4:00 PM';
      else if (lower.includes('5pm') || lower.includes('5 pm')) extracted.time = 'Today 5:00 PM';
      else extracted.time = 'Requested Slot Available';

      // Extract name if provided
      const nameMatch = userMsg.match(/my name is ([a-zA-Z]+)/i) || userMsg.match(/i am ([a-zA-Z]+)/i) || userMsg.match(/name:?\s*([a-zA-Z]+)/i);
      if (nameMatch) {
        extracted.name = nameMatch[1];
      }

      reply = `Thank you ${extracted.name}! I have locked your slot for ${extracted.service} at ${extracted.time}. Our team is looking forward to pampering you!`;

      setSimExtractedData(extracted);
      setSimChat([...newHistory, { sender: 'ai', text: reply, extracted }]);
      setIsSimProcessing(false);

      // Also add to active leads list
      const newLeadObj = {
        id: Date.now(),
        name: extracted.name,
        status: 'NEW',
        interest: extracted.service,
        phone: '+91 98' + Math.floor(10000000 + Math.random() * 90000000),
        source: simChannel,
        time: 'Just now',
        value: '₹2,500',
        confidence: '97%',
        summary: `AI Extracted: ${extracted.service} for ${extracted.time}`
      };
      setLeads(prev => [newLeadObj, ...prev]);
      showToast(`⚡ New AI Lead Captured: ${extracted.name} (${extracted.service})`);
    }, 1000);
  };

  const handleCreateBooking = (e) => {
    e.preventDefault();
    if (!bookingForm.customer) return;

    const newAppt = {
      id: Date.now(),
      customer: bookingForm.customer,
      service: bookingForm.service,
      time: bookingForm.time,
      stylist: bookingForm.stylist,
      status: 'CONFIRMED',
      price: bookingForm.price,
      channel: 'Manual Admin'
    };

    setAppointments(prev => [newAppt, ...prev]);
    setIsBookingModalOpen(false);
    setBookingForm({ customer: '', phone: '', service: 'Hair Cut & Styling', time: '02:00 PM', stylist: 'Meera (Master)', price: '₹1,200' });
    showToast(`✅ Appointment confirmed for ${newAppt.customer}`);
  };

  // --- Views ---

  const HomeView = () => (
    <div className="view-content">
      {/* KPI Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card" style={{ '--stat-color': '#10b981' }}>
          <div className="stat-header">
            <div className="stat-icon-wrap" style={{ background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 4px 14px rgba(16,185,129,0.3)' }}>
              <Calendar size={22} />
            </div>
            <span className="stat-trend trend-up"><TrendingUp size={12} /> +18.4%</span>
          </div>
          <div>
            <div className="stat-value">{stats.bookings_today}</div>
            <div className="stat-label">Today's Bookings</div>
          </div>
        </div>

        <div className="stat-card" style={{ '--stat-color': '#6366f1' }}>
          <div className="stat-header">
            <div className="stat-icon-wrap" style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 4px 14px rgba(99,102,241,0.3)' }}>
              <Users size={22} />
            </div>
            <span className="stat-trend trend-up"><TrendingUp size={12} /> +24.1%</span>
          </div>
          <div>
            <div className="stat-value">{leads.length}</div>
            <div className="stat-label">Active AI Qualified Leads</div>
          </div>
        </div>

        <div className="stat-card" style={{ '--stat-color': '#06b6d4' }}>
          <div className="stat-header">
            <div className="stat-icon-wrap" style={{ background: 'linear-gradient(135deg, #06b6d4, #0891b2)', boxShadow: '0 4px 14px rgba(6,182,212,0.3)' }}>
              <Phone size={22} />
            </div>
            <span className="stat-trend trend-up"><ShieldCheck size={12} /> 99.2%</span>
          </div>
          <div>
            <div className="stat-value">{stats.missed_calls_recovered}</div>
            <div className="stat-label">Recovered Missed Calls</div>
          </div>
        </div>

        <div className="stat-card" style={{ '--stat-color': '#f59e0b' }}>
          <div className="stat-header">
            <div className="stat-icon-wrap" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', boxShadow: '0 4px 14px rgba(245,158,11,0.3)' }}>
              <Zap size={22} />
            </div>
            <span className="stat-trend trend-up"><TrendingUp size={12} /> {stats.conversion_rate}% Conv</span>
          </div>
          <div>
            <div className="stat-value">{stats.estimated_revenue}</div>
            <div className="stat-label">Pipeline Value (Est.)</div>
          </div>
        </div>
      </div>

      {/* Interactive Channels Launcher */}
      <div className="channels-hub">
        <div 
          className="channel-card" 
          style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.25), rgba(79, 70, 229, 0.15))', borderColor: 'rgba(99, 102, 241, 0.4)' }}
          onClick={() => { setSimChannel('Voice AI'); setIsSimulatorOpen(true); }}
        >
          <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg, #6366f1, #4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(99,102,241,0.4)' }}>
            <Phone size={24} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>AI Voice Telephony</h3>
              <span className="status-dot"></span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Twilio Live Speech-to-Speech Bot</p>
          </div>
          <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem' }}>
            <Play size={13} /> Test Call
          </button>
        </div>

        <div 
          className="channel-card" 
          style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.25), rgba(5, 150, 105, 0.15))', borderColor: 'rgba(16, 185, 129, 0.4)' }}
          onClick={() => { setSimChannel('WhatsApp'); setIsSimulatorOpen(true); }}
        >
          <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg, #10b981, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(16,185,129,0.4)' }}>
            <MessageCircle size={24} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>WhatsApp AI Autopilot</h3>
              <span className="status-dot"></span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Meta Cloud API 24/7 Context Bot</p>
          </div>
          <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem' }}>
            <Sparkles size={13} /> Test Chat
          </button>
        </div>
      </div>

      {/* Main Grid: Chart & Today Schedule */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '1.5rem', marginBottom: '1.75rem' }}>
        {/* Activity & Revenue Graph */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>Booking Velocity & Inflow</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Daily appointments scheduled by AI Autopilot vs Lead volume</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', background: 'rgba(99, 102, 241, 0.15)', padding: '4px 10px', borderRadius: 20, fontWeight: 600 }}>● Appointments</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)', background: 'rgba(16, 185, 129, 0.15)', padding: '4px 10px', borderRadius: 20, fontWeight: 600 }}>● New Leads</span>
            </div>
          </div>
          <div style={{ height: 260, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={initialAnalyticsData}>
                <defs>
                  <linearGradient id="colorAppts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '0.85rem' }} />
                <Area type="monotone" dataKey="appointments" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorAppts)" />
                <Area type="monotone" dataKey="leads" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Real-time Schedule Feed */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Today's Timeline</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{appointments.length} appointments queued</p>
            </div>
            <button 
              onClick={() => setIsBookingModalOpen(true)} 
              className="btn-primary" 
              style={{ padding: '5px 10px', fontSize: '0.75rem' }}
            >
              <Plus size={14} /> Add
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxHeight: 270, overflowY: 'auto' }}>
            {appointments.map(appt => (
              <div 
                key={appt.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  background: 'var(--bg-tertiary)',
                  padding: '0.75rem 1rem',
                  borderRadius: 12,
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{appt.customer}</span>
                    <span className={`pill ${appt.status === 'CONFIRMED' ? 'pill-booked' : appt.status === 'IN_PROGRESS' ? 'pill-new' : 'pill-contacted'}`} style={{ fontSize: '0.65rem', padding: '1px 6px' }}>
                      {appt.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
                    {appt.service} • <span style={{ color: 'var(--text-secondary)' }}>{appt.stylist}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-primary)' }}>{appt.time}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{appt.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live AI Leads Feed */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Live AI Autopilot Feed & Entity Extraction</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Real-time zero-shot entity extraction on incoming WhatsApp & voice queries</p>
          </div>
          <button 
            className="btn-secondary" 
            onClick={() => setIsSimulatorOpen(true)}
            style={{ fontSize: '0.78rem', padding: '6px 12px' }}
          >
            <Bot size={14} /> Open AI Sandbox
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
          {leads.slice(0, 3).map(lead => (
            <div 
              key={lead.id} 
              style={{
                background: 'var(--bg-tertiary)',
                borderRadius: 14,
                padding: '1.15rem',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: lead.source === 'WhatsApp' ? '#10b981' : '#6366f1', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.8rem' }}>
                    {lead.name[0]}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{lead.name}</h4>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{lead.source} • {lead.time}</span>
                  </div>
                </div>
                <span className="pill pill-new" style={{ fontSize: '0.65rem' }}>{lead.status}</span>
              </div>

              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'var(--bg-primary)', padding: '8px 10px', borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
                💬 <em>"{lead.summary}"</em>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', paddingTop: 6, borderTop: '1px solid var(--border-subtle)' }}>
                <span style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>Value: {lead.value}</span>
                <span style={{ color: 'var(--text-muted)' }}>AI Confidence: <strong style={{ color: 'var(--text-primary)' }}>{lead.confidence}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const AppointmentsView = () => {
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const dates = Array.from({ length: 30 }, (_, i) => i + 1);

    return (
      <div className="view-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Salon Calendar & Booking Grid</h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Auto-synced with WhatsApp Voice AI Assistant</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn-secondary" style={{ padding: '8px 14px' }}><Filter size={15} /> Filter Stylist</button>
            <button className="btn-primary" onClick={() => setIsBookingModalOpen(true)} style={{ padding: '8px 16px' }}>
              <Plus size={16} /> New Appointment
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr', gap: '1.5rem' }}>
          {/* Calendar Grid */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>August 2026</h3>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button className="header-btn-icon" style={{ width: 32, height: 32 }}><ChevronLeft size={16} /></button>
                <span style={{ fontWeight: 700, fontSize: '0.85rem', padding: '0 8px' }}>Today</span>
                <button className="header-btn-icon" style={{ width: 32, height: 32 }}><ChevronRight size={16} /></button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', border: '1px solid var(--border-subtle)', borderRadius: 12, overflow: 'hidden' }}>
              {days.map(d => (
                <div key={d} style={{ padding: '12px 6px', textAlign: 'center', fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.75rem', background: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-subtle)' }}>
                  {d}
                </div>
              ))}
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={`empty-${i}`} style={{ minHeight: 95, borderRight: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', background: 'rgba(0,0,0,0.1)' }}></div>
              ))}
              {dates.map(d => {
                const isToday = d === 21;
                const hasAppt = d === 21 || d === 22 || d === 24;
                return (
                  <div 
                    key={d} 
                    style={{ 
                      padding: '8px', 
                      minHeight: 95, 
                      borderRight: '1px solid var(--border-subtle)', 
                      borderBottom: '1px solid var(--border-subtle)', 
                      background: isToday ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                      position: 'relative'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: isToday ? 800 : 500, color: isToday ? 'var(--accent-primary)' : 'var(--text-secondary)' }}>
                        {d}
                      </span>
                      {isToday && <span style={{ fontSize: '0.65rem', background: 'var(--accent-primary)', color: '#fff', padding: '1px 5px', borderRadius: 4, fontWeight: 700 }}>TODAY</span>}
                    </div>
                    {hasAppt && (
                      <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <div style={{ fontSize: '0.68rem', padding: '2px 5px', borderRadius: 4, background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          👰 11 AM Priya (Bridal)
                        </div>
                        {d === 21 && (
                          <div style={{ fontSize: '0.68rem', padding: '2px 5px', borderRadius: 4, background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            💇 2:30 PM Vikram (Hair)
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Day Slot Overview */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem' }}>Today's Scheduled Slots</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>Auto-synced calendar queue</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', flex: 1, overflowY: 'auto' }}>
              {appointments.map(a => (
                <div key={a.id} style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 12, border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{a.customer}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: 700 }}>{a.time}</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{a.service}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, paddingTop: 6, borderTop: '1px solid var(--border-subtle)', fontSize: '0.72rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Stylist: <strong>{a.stylist}</strong></span>
                    <span className="pill pill-booked">{a.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const LeadsView = () => {
    const [filterSource, setFilterSource] = useState('ALL');
    const filteredLeads = leads.filter(l => {
      const matchSearch = l.name.toLowerCase().includes(searchQuery.toLowerCase()) || l.interest.toLowerCase().includes(searchQuery.toLowerCase());
      const matchSource = filterSource === 'ALL' || l.source === filterSource;
      return matchSearch && matchSource;
    });

    return (
      <div className="view-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Leads CRM & AI Conversion Funnel</h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Qualified incoming leads from WhatsApp and Twilio Voice</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', background: 'var(--bg-tertiary)', borderRadius: 10, padding: 3, border: '1px solid var(--border-subtle)' }}>
              {['ALL', 'WhatsApp', 'Voice AI', 'Web Widget'].map(s => (
                <button 
                  key={s} 
                  onClick={() => setFilterSource(s)}
                  style={{
                    background: filterSource === s ? 'var(--accent-primary)' : 'transparent',
                    color: filterSource === s ? '#fff' : 'var(--text-secondary)',
                    border: 'none',
                    borderRadius: 8,
                    padding: '6px 12px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            <button className="btn-primary" onClick={() => setIsSimulatorOpen(true)} style={{ padding: '8px 14px' }}>
              <Bot size={15} /> Simulate Lead
            </button>
          </div>
        </div>

        {/* Kanban Columns */}
        <div className="kanban-grid">
          {['NEW', 'CONTACTED', 'BOOKED', 'RETAINED'].map(status => {
            const colLeads = filteredLeads.filter(l => l.status === status || (status === 'RETAINED' && l.status === 'COMPLETED'));
            return (
              <div key={status} className="kanban-col">
                <div className="kanban-col-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 800, letterSpacing: '0.04em' }}>{status}</span>
                    <span style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: 20, fontSize: '0.7rem', fontWeight: 700 }}>
                      {colLeads.length}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', flex: 1, overflowY: 'auto' }}>
                  {colLeads.map(lead => (
                    <div 
                      key={lead.id} 
                      className="lead-kanban-card"
                      onClick={() => setSelectedLead(lead)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{lead.name}</h4>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{lead.phone}</span>
                        </div>
                        <span className={`pill ${lead.source === 'WhatsApp' ? 'pill-booked' : 'pill-new'}`} style={{ fontSize: '0.65rem' }}>
                          {lead.source}
                        </span>
                      </div>

                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'var(--bg-primary)', padding: '6px 8px', borderRadius: 6 }}>
                        ✨ <strong>{lead.interest}</strong>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', marginTop: 4 }}>
                        <span style={{ color: 'var(--accent-emerald)', fontWeight: 700 }}>{lead.value}</span>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <a href={`tel:${lead.phone}`} style={{ color: 'var(--text-secondary)' }} onClick={e => e.stopPropagation()}><Phone size={14} /></a>
                          <a href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" style={{ color: '#10b981' }} onClick={e => e.stopPropagation()}><MessageSquare size={14} /></a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const ConversationsView = () => {
    const [selectedConvId, setSelectedConvId] = useState(conversations[0]?.id || 1);
    const activeConv = conversations.find(c => c.id === selectedConvId) || conversations[0];
    const [replyText, setReplyText] = useState('');

    const handleSendManualReply = (e) => {
      e.preventDefault();
      if (!replyText.trim()) return;

      const updated = conversations.map(c => {
        if (c.id === selectedConvId) {
          return {
            ...c,
            messages: [...c.messages, { sender: 'ai', text: `[Staff Manual Reply] ${replyText}`, time: 'Just now' }]
          };
        }
        return c;
      });
      setConversations(updated);
      setReplyText('');
      showToast('Reply dispatched to customer!');
    };

    return (
      <div className="view-content">
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '1.5rem', height: 'calc(100vh - 140px)' }}>
          {/* Conversation List */}
          <div className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Customer Inbox</h3>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Multi-channel AI logs</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1, overflowY: 'auto' }}>
              {conversations.map(conv => (
                <div 
                  key={conv.id}
                  onClick={() => setSelectedConvId(conv.id)}
                  style={{
                    padding: '0.85rem',
                    borderRadius: 12,
                    background: selectedConvId === conv.id ? 'var(--bg-card-hover)' : 'var(--bg-tertiary)',
                    border: selectedConvId === conv.id ? '1px solid var(--border-active)' : '1px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{conv.customer}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{conv.lastTime}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 180 }}>
                      {conv.messages[conv.messages.length - 1]?.text}
                    </span>
                    <span className={`pill ${conv.channel === 'WhatsApp' ? 'pill-booked' : 'pill-new'}`} style={{ fontSize: '0.62rem' }}>
                      {conv.channel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Conversation Detail */}
          <div className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border-subtle)', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg, #6366f1, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800 }}>
                  {activeConv.avatar}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{activeConv.customer}</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Via {activeConv.channel} • Automated by ClearPath Autopilot</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem' }}><Phone size={13} /> Call</button>
                <button className="btn-primary" onClick={() => setIsBookingModalOpen(true)} style={{ padding: '6px 12px', fontSize: '0.75rem' }}>Book Slot</button>
              </div>
            </div>

            {/* Chat message bubbles */}
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.85rem', paddingRight: '0.5rem' }}>
              {activeConv.messages.map((m, idx) => (
                <div 
                  key={idx} 
                  className={`chat-bubble ${m.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}
                >
                  <div style={{ fontSize: '0.72rem', opacity: 0.7, marginBottom: 2 }}>{m.sender === 'user' ? 'Customer' : 'AI Autopilot'} • {m.time}</div>
                  <div>{m.text}</div>
                  {m.extracted && (
                    <div style={{ marginTop: 6, paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.75rem', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <span className="pill pill-booked">🎯 {m.extracted.service}</span>
                      <span className="pill pill-new">⏰ {m.extracted.time}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Reply Bar */}
            <form onSubmit={handleSendManualReply} style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
              <input 
                type="text" 
                placeholder="Take over chat / send manual reply..." 
                className="form-input" 
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                style={{ flex: 1 }}
              />
              <button type="submit" className="btn-primary">
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const AnalyticsView = () => (
    <div className="view-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Business Intelligence & Autopilot Metrics</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Multi-channel conversion performance and revenue insights</p>
        </div>
        <button className="btn-secondary" style={{ padding: '8px 14px' }}><Download size={15} /> Export Report (CSV)</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Revenue Trend Chart */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Revenue Generated Over Time</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Direct AI-booked treatments (INR)</p>
            </div>
            <span className="pill pill-booked">+32.8% vs last week</span>
          </div>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={initialAnalyticsData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} />
                <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Acquisition Breakdown */}
        <div className="card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem' }}>Channel Share</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Total lead origins</p>
          <div style={{ height: 180, position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie data={channelData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                  {channelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>1,080</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Interactions</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
            {channelData.map(c => (
              <div key={c.name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: c.color }}></span>
                  {c.name}
                </span>
                <span style={{ fontWeight: 700 }}>{c.value} ({Math.round(c.value / 10.8)}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Services Ranking */}
      <div className="card">
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.25rem' }}>Top Requested Services by AI Clients</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          {[
            { name: 'Bridal Makeup & Hair', count: 142, rev: '₹9,23,000', pct: 85, color: '#6366f1' },
            { name: 'Keratin Hair Spa & Treatment', count: 118, rev: '₹3,77,600', pct: 72, color: '#10b981' },
            { name: 'Hydra Facial & Skin Glow', count: 96, rev: '₹2,40,000', pct: 58, color: '#06b6d4' },
            { name: 'Global Hair Colour', count: 74, rev: '₹3,55,200', pct: 45, color: '#f59e0b' }
          ].map(svc => (
            <div key={svc.name} style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 12, border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>{svc.name}</span>
                <span style={{ fontWeight: 700, fontSize: '0.88rem', color: svc.color }}>{svc.rev}</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.08)', height: 6, borderRadius: 10, overflow: 'hidden', marginBottom: 6 }}>
                <div style={{ width: `${svc.pct}%`, background: svc.color, height: '100%', borderRadius: 10 }}></div>
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{svc.count} appointments scheduled</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const SettingsView = () => (
    <div className="view-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>AI Autopilot & Business Configuration</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Manage bot behavior, integration keys, and salon catalog</p>
        </div>
        <button className="btn-primary" onClick={() => showToast('Configuration saved successfully!')} style={{ padding: '8px 16px' }}>
          <Check size={16} /> Save Changes
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem' }}>
        {/* Salon Profile & Persona Tuning */}
        <div className="card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.25rem' }}>Business & AI Persona Tuning</h3>
          
          <div className="form-group">
            <label className="form-label">Business / Salon Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={settings.businessName} 
              onChange={e => setSettings({ ...settings, businessName: e.target.value })}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Support / WhatsApp Phone</label>
              <input 
                type="text" 
                className="form-input" 
                value={settings.phone} 
                onChange={e => setSettings({ ...settings, phone: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">AI Conversation Tone</label>
              <select 
                className="form-select"
                value={settings.botTone}
                onChange={e => setSettings({ ...settings, botTone: e.target.value })}
              >
                <option>Warm & Professional</option>
                <option>Luxury High-End</option>
                <option>Fast & Direct</option>
                <option>Casual & Friendly</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Salon Address & Landmark</label>
            <input 
              type="text" 
              className="form-input" 
              value={settings.address} 
              onChange={e => setSettings({ ...settings, address: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Business Rules & Knowledge Prompt Injection</label>
            <textarea 
              className="form-textarea" 
              rows={4} 
              defaultValue="Rules: 1. Haircuts take 45 mins. 2. Bridal makeup requires 3 hours advance booking. 3. Free consultation on all hair treatments. 4. Always be polite, professional, and invite customers for slot confirmation."
            />
          </div>
        </div>

        {/* Integration Status Badges */}
        <div className="card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.25rem' }}>Engine Health & Integrations</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 12, border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Google Gemini 1.5 Flash</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Zero-shot Entity Extraction Engine</div>
              </div>
              <span className="pill pill-booked">🟢 Active</span>
            </div>

            <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 12, border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Twilio Programmable Voice</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Interactive IVR & Speech Webhook</div>
              </div>
              <span className="pill pill-booked">🟢 Connected</span>
            </div>

            <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 12, border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Meta Cloud API (WhatsApp)</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Webhook verify token configured</div>
              </div>
              <span className="pill pill-booked">🟢 Live</span>
            </div>

            <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 12, border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Supabase PostgreSQL</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Cloud SQL persistence & Excel backup</div>
              </div>
              <span className="pill pill-booked">🟢 Synced</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCurrentView = () => {
    switch (activeView) {
      case 'Home': return <HomeView />;
      case 'Appointments': return <AppointmentsView />;
      case 'Leads': return <LeadsView />;
      case 'Conversations': return <ConversationsView />;
      case 'Analytics': return <AnalyticsView />;
      case 'Settings': return <SettingsView />;
      default: return <HomeView />;
    }
  };

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          background: 'linear-gradient(135deg, #10b981, #059669)',
          color: '#fff',
          padding: '12px 20px',
          borderRadius: 12,
          boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)',
          zIndex: 1000,
          fontWeight: 600,
          fontSize: '0.88rem',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <CheckCircle2 size={18} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand-header">
          <div className="brand-logo-icon">
            <Sparkles size={22} />
          </div>
          <div>
            <div className="brand-title">ClearPath AI</div>
            <div className="brand-subtitle">Business Autopilot</div>
          </div>
        </div>

        <div className="sidebar-status-box">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)' }}>AI RECEPTIONIST</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.7rem', color: 'var(--accent-emerald)', fontWeight: 700 }}>
              <span className="status-dot"></span> LIVE
            </span>
          </div>
          <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Multi-channel voice & text active</p>
        </div>

        <nav className="nav-group">
          <div className="nav-section-label">Main Menu</div>
          <SidebarItem icon={LayoutDashboard} label="Command Center" active={activeView === 'Home'} onClick={() => setActiveView('Home')} />
          <SidebarItem icon={Calendar} label="Appointments" badge="5" active={activeView === 'Appointments'} onClick={() => setActiveView('Appointments')} />
          <SidebarItem icon={Users} label="Leads Pipeline" badge={leads.length.toString()} pulse={true} active={activeView === 'Leads'} onClick={() => setActiveView('Leads')} />
          <SidebarItem icon={MessageSquare} label="Conversations" badge="2" active={activeView === 'Conversations'} onClick={() => setActiveView('Conversations')} />
          <SidebarItem icon={PieChart} label="Analytics" active={activeView === 'Analytics'} onClick={() => setActiveView('Analytics')} />
          
          <div className="nav-section-label" style={{ marginTop: '0.75rem' }}>Configuration</div>
          <SidebarItem icon={Settings} label="Settings & AI Tuning" active={activeView === 'Settings'} onClick={() => setActiveView('Settings')} />
        </nav>

        <div className="sidebar-footer">
          <div className="profile-card">
            <div className="avatar">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Salon Avatar" />
            </div>
            <div>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>{settings.businessName}</h4>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Admin Owner</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Layout */}
      <div className="content-wrapper">
        <header className="header">
          <div className="header-left">
            <div className="view-title-wrap">
              <h1 className="view-title">{activeView === 'Home' ? 'Command Center' : activeView}</h1>
              <span className="view-desc">AI Multi-Channel Assistant • 24/7 Autopilot</span>
            </div>
          </div>

          <div className="header-actions">
            <div className="search-bar">
              <Search size={16} style={{ position: 'absolute', left: 12, color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search leads, slots..." 
                className="search-input"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>

            <button 
              className="header-btn-icon"
              title="Toggle Theme"
              onClick={() => {
                const next = theme === 'dark' ? 'light' : 'dark';
                setTheme(next);
                document.documentElement.setAttribute('data-theme', next);
              }}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button 
              className="btn-secondary" 
              onClick={() => setIsSimulatorOpen(true)}
              style={{ fontSize: '0.8rem' }}
            >
              <Bot size={15} />
              <span>AI Sandbox</span>
            </button>

            <button 
              className="btn-primary"
              onClick={() => setIsBookingModalOpen(true)}
            >
              <Plus size={16} />
              <span>New Booking</span>
            </button>
          </div>
        </header>

        {/* Dynamic View Mount */}
        {renderCurrentView()}
      </div>

      {/* --- AI Live Sandbox Modal --- */}
      {isSimulatorOpen && (
        <div className="modal-backdrop" onClick={() => setIsSimulatorOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: 640 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #6366f1, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                  <Sparkles size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>ClearPath AI Live Sandbox</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Simulate customer speech/text & verify entity extraction</p>
                </div>
              </div>
              <button className="header-btn-icon" onClick={() => setIsSimulatorOpen(false)}><X size={18} /></button>
            </div>

            {/* Channel selector */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              {['WhatsApp', 'Voice AI'].map(ch => (
                <button
                  key={ch}
                  onClick={() => setSimChannel(ch)}
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: 10,
                    border: simChannel === ch ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                    background: simChannel === ch ? 'rgba(99, 102, 241, 0.2)' : 'var(--bg-tertiary)',
                    color: simChannel === ch ? '#fff' : 'var(--text-secondary)',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer'
                  }}
                >
                  {ch === 'WhatsApp' ? '💬 WhatsApp Chat Bot' : '🎙️ Twilio Speech Bot'}
                </button>
              ))}
            </div>

            {/* Chat Box */}
            <div style={{ height: 260, overflowY: 'auto', background: 'var(--bg-primary)', borderRadius: 12, padding: '1rem', border: '1px solid var(--border-subtle)', marginBottom: '1rem' }}>
              {simChat.map((m, idx) => (
                <div key={idx} className={`chat-bubble ${m.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}>
                  {m.text}
                  {m.extracted && (
                    <div style={{ marginTop: 6, paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.72rem', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <span className="pill pill-booked">Name: {m.extracted.name}</span>
                      <span className="pill pill-new">Svc: {m.extracted.service}</span>
                      <span className="pill pill-contacted">Time: {m.extracted.time}</span>
                    </div>
                  )}
                </div>
              ))}
              {isSimProcessing && (
                <div className="chat-bubble chat-bubble-ai" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <RefreshCw size={14} className="animate-spin" /> AI Reasoning & Extracting Entities...
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSimulateMessage} style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                placeholder={simChannel === 'WhatsApp' ? "e.g. 'Can I book a bridal makeup tomorrow at 3pm? My name is Kavita'" : "Speak: 'I want a quick haircut today around 5pm'"} 
                className="form-input" 
                value={simInput}
                onChange={e => setSimInput(e.target.value)}
                style={{ flex: 1 }}
              />
              <button type="submit" className="btn-primary" disabled={isSimProcessing}>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- New Appointment Modal --- */}
      {isBookingModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsBookingModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Schedule New Appointment</h3>
              <button className="header-btn-icon" onClick={() => setIsBookingModalOpen(false)}><X size={18} /></button>
            </div>

            <form onSubmit={handleCreateBooking}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Customer Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Ananya Roy" 
                    className="form-input" 
                    value={bookingForm.customer}
                    onChange={e => setBookingForm({ ...bookingForm, customer: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input 
                    type="text" 
                    placeholder="+91 98765 00000" 
                    className="form-input" 
                    value={bookingForm.phone}
                    onChange={e => setBookingForm({ ...bookingForm, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Requested Treatment / Service</label>
                <select 
                  className="form-select"
                  value={bookingForm.service}
                  onChange={e => setBookingForm({ ...bookingForm, service: e.target.value })}
                >
                  <option>Hair Cut & Styling (₹1,200)</option>
                  <option>Bridal Makeup & Hair (₹6,500)</option>
                  <option>Keratin Hair Spa (₹3,200)</option>
                  <option>Hydra Facial Deep Cleanse (₹2,500)</option>
                  <option>Global Hair Colour (₹4,800)</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Time Slot</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={bookingForm.time}
                    onChange={e => setBookingForm({ ...bookingForm, time: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Assigned Stylist</label>
                  <select 
                    className="form-select"
                    value={bookingForm.stylist}
                    onChange={e => setBookingForm({ ...bookingForm, stylist: e.target.value })}
                  >
                    <option>Meera (Master Stylist)</option>
                    <option>Aryan (Senior Hairdresser)</option>
                    <option>Tara (Skin Specialist)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsBookingModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Confirm Booking</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
