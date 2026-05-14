import React, { useState } from 'react';
import { 
  LayoutDashboard, Bed, Users, Ticket, BarChart3, 
  Settings, LogOut, Bell, Search, Plus, CheckCircle2, Clock
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';

const data = [
  { name: 'Mon', revenue: 45000, occupancy: 65 },
  { name: 'Tue', revenue: 52000, occupancy: 70 },
  { name: 'Wed', revenue: 48000, occupancy: 68 },
  { name: 'Thu', revenue: 61000, occupancy: 85 },
  { name: 'Fri', revenue: 85000, occupancy: 95 },
  { name: 'Sat', revenue: 95000, occupancy: 100 },
  { name: 'Sun', revenue: 72000, occupancy: 80 },
];

const SidebarItem = ({ icon, label, active, onClick }) => (
  <div 
    onClick={onClick}
    style={{
      display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem',
      cursor: 'pointer', borderRadius: '8px', marginBottom: '0.5rem',
      background: active ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
      color: active ? 'var(--accent)' : 'rgba(255, 255, 255, 0.7)',
      transition: 'all 0.3s ease'
    }}
  >
    {icon}
    <span style={{ fontWeight: active ? '600' : '400' }}>{label}</span>
  </div>
);

const StatCard = ({ title, value, icon, trend }) => (
  <div className="glass-card" style={{ padding: '1.5rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</p>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--primary)' }}>{value}</h2>
        <span style={{ color: trend > 0 ? '#10b981' : '#ef4444', fontSize: '0.8rem', fontWeight: '600' }}>
          {trend > 0 ? '+' : ''}{trend}% from last week
        </span>
      </div>
      <div style={{ color: 'var(--accent)', background: 'rgba(212, 175, 55, 0.1)', padding: '0.8rem', borderRadius: '12px' }}>
        {icon}
      </div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f0f2f5' }}>
      {/* Sidebar */}
      <div style={{ width: '280px', background: 'var(--primary)', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: 'white', fontSize: '1.5rem', fontWeight: '700', marginBottom: '3rem', fontFamily: 'Playfair Display' }}>
          WHIRLSPRING <span style={{ color: 'var(--accent)' }}>Admin</span>
        </div>

        <div style={{ flex: 1 }}>
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
          <SidebarItem icon={<Bed size={20} />} label="Rooms" active={activeTab === 'Rooms'} onClick={() => setActiveTab('Rooms')} />
          <SidebarItem icon={<Users size={20} />} label="Guests" active={activeTab === 'Guests'} onClick={() => setActiveTab('Guests')} />
          <SidebarItem icon={<Ticket size={20} />} label="Vouchers" active={activeTab === 'Vouchers'} onClick={() => setActiveTab('Vouchers')} />
          <SidebarItem icon={<BarChart3 size={20} />} label="Reports" active={activeTab === 'Reports'} onClick={() => setActiveTab('Reports')} />
          <SidebarItem icon={<Settings size={20} />} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
        </div>

        <SidebarItem icon={<LogOut size={20} />} label="Logout" />
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '2rem' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', marginBottom: '0.2rem' }}>Welcome back, Admin</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Here's what's happening today at Whirlspring.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input type="text" placeholder="Search..." style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '8px', border: '1px solid #ddd', width: '250px' }} />
            </div>
            <div style={{ color: 'var(--text-muted)', cursor: 'pointer' }}><Bell size={20} /></div>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', color: 'var(--primary)' }}>A</div>
          </div>
        </header>

        {activeTab === 'Dashboard' && (
          <div className="animate-fade-in">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
              <StatCard title="Total Revenue" value="Ksh 454,200" icon={<BarChart3 />} trend={12} />
              <StatCard title="Occupancy Rate" value="84%" icon={<Bed />} trend={5} />
              <StatCard title="Active Bookings" value="128" icon={<Users />} trend={-2} />
              <StatCard title="Vouchers Issued" value="45" icon={<Ticket />} trend={8} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
              <div className="glass-card" style={{ padding: '1.5rem', height: '400px' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Revenue Analytics</h3>
                <ResponsiveContainer width="100%" height="85%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="var(--accent)" fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3>Recent Bookings</h3>
                  <button style={{ color: 'var(--accent)', background: 'transparent', fontSize: '0.8rem', fontWeight: '600' }}>View All</button>
                </div>
                <div style={{ display: 'grid', gap: '1.2rem' }}>
                  {[
                    { name: 'John Doe', room: 'Suite 402', status: 'Confirmed', time: '2 mins ago' },
                    { name: 'Sarah W.', room: 'Deluxe 105', status: 'Pending', time: '15 mins ago' },
                    { name: 'Michael O.', room: 'Exec 301', status: 'Check-in', time: '1 hour ago' },
                    { name: 'Jane Smith', room: 'Suite 404', status: 'Confirmed', time: '3 hours ago' },
                  ].map((booking, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--surface-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Users size={20} color="var(--primary)" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: '0.9rem' }}>{booking.name}</h4>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{booking.room} • {booking.time}</p>
                      </div>
                      <span style={{ 
                        fontSize: '0.7rem', padding: '0.3rem 0.6rem', borderRadius: '20px',
                        background: booking.status === 'Confirmed' ? '#d1fae5' : booking.status === 'Pending' ? '#fef3c7' : '#dbeafe',
                        color: booking.status === 'Confirmed' ? '#065f46' : booking.status === 'Pending' ? '#92400e' : '#1e40af'
                      }}>{booking.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Rooms' && (
          <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2>Room Inventory</h2>
              <button className="btn btn-accent" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.2rem' }}>
                <Plus size={18} /> Add Room
              </button>
            </div>
            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead style={{ background: 'var(--surface-alt)' }}>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '1rem 1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Room Number</th>
                    <th style={{ textAlign: 'left', padding: '1rem 1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Type</th>
                    <th style={{ textAlign: 'left', padding: '1rem 1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status</th>
                    <th style={{ textAlign: 'left', padding: '1rem 1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Price</th>
                    <th style={{ textAlign: 'left', padding: '1rem 1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { no: '101', type: 'Deluxe', status: 'Available', price: '15,000' },
                    { no: '102', type: 'Deluxe', status: 'Occupied', price: '15,000' },
                    { no: '201', type: 'Executive', status: 'Cleaning', price: '25,000' },
                    { no: '401', type: 'Presidential', status: 'Available', price: '45,000' },
                  ].map((room, i) => (
                    <tr key={i} style={{ borderTop: '1px solid #f0f0f0' }}>
                      <td style={{ padding: '1rem 1.5rem', fontWeight: '600' }}>{room.no}</td>
                      <td style={{ padding: '1rem 1.5rem' }}>{room.type}</td>
                      <td style={{ padding: '1rem 1.5rem' }}>
                        <span style={{ 
                          fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem',
                          color: room.status === 'Available' ? '#10b981' : room.status === 'Occupied' ? '#ef4444' : '#f59e0b'
                        }}>
                          {room.status === 'Available' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                          {room.status}
                        </span>
                      </td>
                      <td style={{ padding: '1rem 1.5rem' }}>Ksh {room.price}</td>
                      <td style={{ padding: '1rem 1.5rem' }}>
                        <button style={{ color: 'var(--primary)', background: 'transparent', fontWeight: '600', fontSize: '0.8rem' }}>Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
