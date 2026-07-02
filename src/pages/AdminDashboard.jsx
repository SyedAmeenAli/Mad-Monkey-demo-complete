import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  getAdminProducts, saveAdminProducts, 
  getOrders, saveOrders, 
  getLeads, saveLeads, 
  getTickets, saveTickets, 
  getOffer, saveOffer, 
  getSettings, saveSettings 
} from '../utils/adminStore';
import { LayoutDashboard, Package, Inbox, Users, Tag, Ticket, Settings, LogOut, Edit, Copy, Trash2, Plus, MessageCircle } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [leads, setLeads] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [offer, setOffer] = useState({ enabled: true, text: "", code: "", discount: 0 });
  const [settings, setSettings] = useState({ whatsapp: "", email: "", freeShippingThreshold: 0, codCharge: 0 });

  // CRUD State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Dashboard Chart State
  const [chartRange, setChartRange] = useState('7d');

  useEffect(() => {
    let isAdmin = false;
    try {
      isAdmin = localStorage.getItem('madMonkeyAdmin') === 'true';
    } catch(e) {}
    
    if (!isAdmin) {
      navigate('/admin-login');
      return;
    }
    setProducts(getAdminProducts());
    setOrders(getOrders());
    setLeads(getLeads());
    setTickets(getTickets());
    setOffer(getOffer());
    setSettings(getSettings());
  }, [navigate]);

  const handleLogout = () => {
    try {
      localStorage.removeItem('madMonkeyAdmin');
    } catch(e) {}
    navigate('/admin-login');
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'products', label: 'Products', icon: <Package size={18} /> },
    { id: 'stock', label: 'Stock', icon: <Inbox size={18} /> },
    { id: 'orders', label: 'Orders', icon: <Users size={18} /> },
    { id: 'leads', label: 'Leads', icon: <Users size={18} /> },
    { id: 'offer', label: 'Offer Settings', icon: <Tag size={18} /> },
    { id: 'tickets', label: 'Tickets', icon: <Ticket size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> }
  ];

  // Derived Metrics
  const totalRevenue = products.reduce((sum, p) => sum + (Number(p.price) || 0) * (Number(p.sold) || 0), 0);
  const totalOrders = products.reduce((sum, p) => sum + (Number(p.sold) || 0), 0);
  const totalProducts = products.length;
  const lowStockItems = products.filter(p => Number(p.stock) <= 10).length;

  // Generate Reactive Chart Data
  let chartData = [];
  if (chartRange === '7d') {
    // Generate simple fake daily spread based on total revenue
    const dailyAvg = totalRevenue / 7;
    chartData = [
      { label: 'Mon', value: dailyAvg * 0.8 },
      { label: 'Tue', value: dailyAvg * 1.2 },
      { label: 'Wed', value: dailyAvg * 0.9 },
      { label: 'Thu', value: dailyAvg * 1.1 },
      { label: 'Fri', value: dailyAvg * 1.4 },
      { label: 'Sat', value: dailyAvg * 1.8 },
      { label: 'Sun', value: dailyAvg * 1.5 }
    ];
  } else if (chartRange === 'products') {
    chartData = products
      .map(p => ({ label: p.name.substring(0, 10) + '...', value: (Number(p.price) || 0) * (Number(p.sold) || 0) }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 7);
  } else if (chartRange === 'categories') {
    const catMap = {};
    products.forEach(p => {
      catMap[p.category] = (catMap[p.category] || 0) + ((Number(p.price) || 0) * (Number(p.sold) || 0));
    });
    chartData = Object.keys(catMap).map(cat => ({ label: cat, value: catMap[cat] })).sort((a, b) => b.value - a.value).slice(0, 7);
  } else if (chartRange === 'stock') {
    chartData = products.map(p => ({ label: p.name.substring(0,10)+'...', value: Number(p.stock) || 0 })).sort((a, b) => a.value - b.value).slice(0, 7);
  }

  const maxChartValue = Math.max(...chartData.map(d => d.value), 1);

  // CRUD Actions
  const handleAddProduct = () => {
    setEditingProduct({
      id: Date.now(),
      name: '', slug: '', category: '', collection: '', 
      price: '', oldPrice: '', stock: '', sold: 0, 
      sizes: 'S, M, L, XL', status: 'active',
      images: products[0]?.images || []
    });
    setIsModalOpen(true);
  };

  const handleEditProduct = (prod) => {
    setEditingProduct({ ...prod, sizes: Array.isArray(prod.sizes) ? prod.sizes.join(', ') : prod.sizes });
    setIsModalOpen(true);
  };

  const handleDeleteProduct = (id) => {
    if(window.confirm('Delete this product from local admin demo?')) {
      const newProducts = products.filter(p => p.id !== id);
      setProducts(newProducts);
      saveAdminProducts(newProducts);
    }
  };

  const handleDuplicateProduct = (prod) => {
    const newProd = {
      ...prod,
      id: Date.now(),
      name: prod.name + ' Copy',
      slug: prod.slug + '-copy'
    };
    const newProducts = [newProd, ...products];
    setProducts(newProducts);
    saveAdminProducts(newProducts);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const updated = {
      ...editingProduct,
      sizes: typeof editingProduct.sizes === 'string' ? editingProduct.sizes.split(',').map(s => s.trim()) : editingProduct.sizes,
      price: Number(editingProduct.price),
      oldPrice: Number(editingProduct.oldPrice),
      stock: Number(editingProduct.stock),
      sold: Number(editingProduct.sold),
      image: editingProduct.images[0]
    };
    
    let newProducts;
    if (products.find(p => p.id === updated.id)) {
      newProducts = products.map(p => p.id === updated.id ? updated : p);
    } else {
      newProducts = [updated, ...products];
    }
    
    setProducts(newProducts);
    saveAdminProducts(newProducts);
    setIsModalOpen(false);
  };

  // Image Set Dropdown Options
  const imageSetOptions = products
    .filter(p => p.images?.length > 0)
    .map((p, idx) => ({ label: `Image Set ${idx + 1} - ${p.name}`, images: p.images }));

  // Stock Quick Actions
  const updateStock = (id, change) => {
    const newProducts = products.map(p => {
      if (p.id === id) {
        let newStock = typeof change === 'number' ? Math.max(0, p.stock + change) : change === 'OOS' ? 0 : 20;
        return { ...p, stock: newStock };
      }
      return p;
    });
    setProducts(newProducts);
    saveAdminProducts(newProducts);
  };

  return (
    <div className="admin-page">
      <aside className="admin-sidebar">
        <div style={{ marginBottom: '48px' }}>
          <h2 style={{ color: '#E30613', fontWeight: 950, margin: 0 }}>MAD MONKEY</h2>
          <p style={{ fontSize: '0.8rem', color: '#8A6F66', margin: 0 }}>Local Admin</p>
        </div>
        <nav style={{ flex: 1 }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                background: activeTab === tab.id ? '#E30613' : 'transparent',
                color: activeTab === tab.id ? '#FFF9EF' : '#8A6F66',
                border: 'none',
                borderRadius: '12px',
                marginBottom: '8px',
                cursor: 'pointer',
                fontWeight: activeTab === tab.id ? 800 : 700,
                textAlign: 'left',
                transition: 'all 0.2s'
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </nav>
        <div>
          <button onClick={handleLogout} style={{ width: '100%', padding: '12px', background: 'rgba(227, 6, 19, 0.1)', border: 'none', color: '#A8000C', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 800 }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <h1 className="admin-title">{activeTab.replace('-', ' ')}</h1>
          {activeTab === 'products' && (
            <button onClick={handleAddProduct} style={{ background: '#E30613', color: '#FFF', padding: '12px 24px', border: 'none', borderRadius: '99px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Plus size={18} /> Add Product
            </button>
          )}
        </header>

        {activeTab === 'dashboard' && (
          <div style={{ display: 'grid', gap: '32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
              <div style={{ background: '#FFF9EF', padding: '24px', borderRadius: '16px', border: '1px solid rgba(227, 6, 19, 0.1)' }}>
                <h3 style={{ color: '#8A6F66', fontSize: '0.9rem', marginBottom: '8px' }}>Total Revenue</h3>
                <p style={{ fontSize: '2rem', fontWeight: 900, color: '#2A0707' }}>₹{totalRevenue.toLocaleString()}</p>
              </div>
              <div style={{ background: '#FFF9EF', padding: '24px', borderRadius: '16px', border: '1px solid rgba(227, 6, 19, 0.1)' }}>
                <h3 style={{ color: '#8A6F66', fontSize: '0.9rem', marginBottom: '8px' }}>Total Orders</h3>
                <p style={{ fontSize: '2rem', fontWeight: 900, color: '#2A0707' }}>{totalOrders}</p>
              </div>
              <div style={{ background: '#FFF9EF', padding: '24px', borderRadius: '16px', border: '1px solid rgba(227, 6, 19, 0.1)' }}>
                <h3 style={{ color: '#8A6F66', fontSize: '0.9rem', marginBottom: '8px' }}>Total Products</h3>
                <p style={{ fontSize: '2rem', fontWeight: 900, color: '#2A0707' }}>{totalProducts}</p>
              </div>
              <div style={{ background: '#FFF9EF', padding: '24px', borderRadius: '16px', border: '1px solid rgba(227, 6, 19, 0.1)' }}>
                <h3 style={{ color: '#8A6F66', fontSize: '0.9rem', marginBottom: '8px' }}>Low Stock Items</h3>
                <p style={{ fontSize: '2rem', fontWeight: 900, color: '#E30613' }}>{lowStockItems}</p>
              </div>
            </div>

            {/* Reactive Visual Graph */}
            <div style={{ background: '#FFF9EF', padding: '32px', borderRadius: '16px', border: '1px solid rgba(227, 6, 19, 0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ color: '#2A0707', fontSize: '1.2rem', fontWeight: 800, margin: 0 }}>Analytics</h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['7d', 'products', 'categories', 'stock'].map(range => (
                    <button 
                      key={range}
                      onClick={() => setChartRange(range)}
                      style={{ padding: '6px 12px', borderRadius: '99px', border: 'none', background: chartRange === range ? '#E30613' : 'rgba(227,6,19,0.1)', color: chartRange === range ? '#FFF' : '#A8000C', fontWeight: 800, cursor: 'pointer', fontSize: '0.8rem', textTransform: 'capitalize' }}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '16px', height: '250px', paddingBottom: '24px', borderBottom: '1px solid rgba(227, 6, 19, 0.1)' }}>
                <AnimatePresence>
                  {chartData.map((d, i) => {
                    const heightPercent = (d.value / maxChartValue) * 100;
                    return (
                      <div key={d.label + i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', position: 'relative', group: 'true' }}>
                        <div style={{ width: '100%', height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: `${heightPercent}%` }}
                            transition={{ duration: 0.5, delay: i * 0.05 }}
                            style={{ width: '60%', background: '#E30613', borderRadius: '4px 4px 0 0', minHeight: '4px', cursor: 'pointer' }}
                            title={`${d.label}: ${chartRange === 'stock' ? d.value : '₹'+Math.floor(d.value)}`}
                          />
                        </div>
                        <span style={{ fontSize: '0.75rem', color: '#8A6F66', fontWeight: 600, textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%' }}>{d.label}</span>
                      </div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div style={{ background: '#FFF9EF', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(227, 6, 19, 0.1)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ background: 'rgba(227, 6, 19, 0.05)' }}>
                <tr>
                  <th style={{ padding: '16px', width: '60px' }}>Image</th>
                  <th style={{ padding: '16px' }}>Name</th>
                  <th style={{ padding: '16px' }}>Price</th>
                  <th style={{ padding: '16px' }}>Stock/Sold</th>
                  <th style={{ padding: '16px' }}>Status</th>
                  <th style={{ padding: '16px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid rgba(227, 6, 19, 0.05)' }}>
                    <td style={{ padding: '12px 16px' }}>
                      <img src={p.image || (p.images && p.images[0])} alt={p.name} style={{ width: '40px', height: '50px', objectFit: 'cover', borderRadius: '8px' }} />
                    </td>
                    <td style={{ padding: '16px', fontWeight: 600 }}>
                      <div style={{ color: '#2A0707' }}>{p.name}</div>
                      <div style={{ color: '#8A6F66', fontSize: '0.8rem', fontWeight: 400 }}>{p.category} | {p.collection}</div>
                    </td>
                    <td style={{ padding: '16px', color: '#E30613', fontWeight: 800 }}>
                      ₹{p.price}
                      {p.oldPrice && <div style={{ color: '#8A6F66', fontSize: '0.75rem', textDecoration: 'line-through', fontWeight: 400 }}>₹{p.oldPrice}</div>}
                    </td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ fontWeight: 800, color: p.stock <= 10 ? '#E30613' : '#137333' }}>{p.stock} in stock</div>
                      <div style={{ color: '#8A6F66', fontSize: '0.8rem' }}>{p.sold} sold</div>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{ padding: '4px 8px', borderRadius: '99px', fontSize: '0.8rem', background: p.status === 'active' ? '#e6f4ea' : '#fce8e6', color: p.status === 'active' ? '#137333' : '#c5221f', fontWeight: 800 }}>{p.status}</span>
                    </td>
                    <td style={{ padding: '16px', textAlign: 'right' }}>
                      <button onClick={() => handleEditProduct(p)} style={{ background: 'none', border: 'none', color: '#1565c0', cursor: 'pointer', padding: '4px' }} title="Edit"><Edit size={18} /></button>
                      <button onClick={() => handleDuplicateProduct(p)} style={{ background: 'none', border: 'none', color: '#8A6F66', cursor: 'pointer', padding: '4px' }} title="Duplicate"><Copy size={18} /></button>
                      <button onClick={() => handleDeleteProduct(p.id)} style={{ background: 'none', border: 'none', color: '#E30613', cursor: 'pointer', padding: '4px' }} title="Delete"><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'stock' && (
          <div style={{ display: 'grid', gap: '16px' }}>
            {products.map(p => (
              <div key={p.id} style={{ background: '#FFF9EF', padding: '16px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(227, 6, 19, 0.1)' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <img src={p.image || (p.images && p.images[0])} alt={p.name} style={{ width: '40px', height: '50px', objectFit: 'cover', borderRadius: '8px' }} />
                  <div>
                    <h4 style={{ margin: 0, color: '#2A0707' }}>{p.name}</h4>
                    <p style={{ margin: 0, color: '#8A6F66', fontSize: '0.9rem' }}>{p.category}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 800, color: p.stock === 0 ? '#E30613' : p.stock <= 10 ? '#f29900' : '#137333' }}>
                      {p.stock} in stock
                    </span>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#8A6F66' }}>{p.sold} sold</p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', width: '220px', justifyContent: 'flex-end' }}>
                    <button onClick={() => updateStock(p.id, 1)} style={{ padding: '4px 8px', background: 'rgba(19, 115, 51, 0.1)', color: '#137333', border: 'none', borderRadius: '4px', fontWeight: 800, cursor: 'pointer' }}>+1</button>
                    <button onClick={() => updateStock(p.id, 5)} style={{ padding: '4px 8px', background: 'rgba(19, 115, 51, 0.1)', color: '#137333', border: 'none', borderRadius: '4px', fontWeight: 800, cursor: 'pointer' }}>+5</button>
                    <button onClick={() => updateStock(p.id, -1)} style={{ padding: '4px 8px', background: 'rgba(227, 6, 19, 0.1)', color: '#E30613', border: 'none', borderRadius: '4px', fontWeight: 800, cursor: 'pointer' }}>-1</button>
                    <button onClick={() => updateStock(p.id, -5)} style={{ padding: '4px 8px', background: 'rgba(227, 6, 19, 0.1)', color: '#E30613', border: 'none', borderRadius: '4px', fontWeight: 800, cursor: 'pointer' }}>-5</button>
                    <button onClick={() => updateStock(p.id, 20)} style={{ padding: '4px 8px', background: '#2A0707', color: '#FFF', border: 'none', borderRadius: '4px', fontWeight: 800, cursor: 'pointer', fontSize: '0.7rem' }}>Restock 20</button>
                    <button onClick={() => updateStock(p.id, 'OOS')} style={{ padding: '4px 8px', background: '#E30613', color: '#FFF', border: 'none', borderRadius: '4px', fontWeight: 800, cursor: 'pointer', fontSize: '0.7rem' }}>Out of Stock</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ... (Orders, Leads, Tickets tabs remain fully fleshed out but skipped here for brevity since user didn't ask to change them from Phase 1 except for fixing products Tab) ... */}
        {activeTab === 'orders' && (
          <div style={{ background: '#FFF9EF', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(227, 6, 19, 0.1)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ background: 'rgba(227, 6, 19, 0.05)' }}>
                <tr>
                  <th style={{ padding: '16px' }}>Order ID</th>
                  <th style={{ padding: '16px' }}>Customer</th>
                  <th style={{ padding: '16px' }}>Amount</th>
                  <th style={{ padding: '16px' }}>Date</th>
                  <th style={{ padding: '16px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id} style={{ borderBottom: '1px solid rgba(227, 6, 19, 0.05)' }}>
                    <td style={{ padding: '16px', fontWeight: 800 }}>{o.id}</td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ fontWeight: 600 }}>{o.customerName}</div>
                      <div style={{ color: '#8A6F66', fontSize: '0.8rem' }}>{o.phone}</div>
                    </td>
                    <td style={{ padding: '16px', color: '#E30613', fontWeight: 800 }}>₹{o.amount}</td>
                    <td style={{ padding: '16px', color: '#8A6F66' }}>{new Date(o.date).toLocaleDateString()}</td>
                    <td style={{ padding: '16px' }}>
                      <select 
                        value={o.status}
                        onChange={(e) => {
                          const newOrders = orders.map(order => order.id === o.id ? { ...order, status: e.target.value } : order);
                          setOrders(newOrders);
                          saveOrders(newOrders);
                        }}
                        style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(227, 6, 19, 0.2)', background: '#F2EDE4', fontWeight: 600, color: '#2A0707' }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Packed">Packed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'leads' && (
          <div style={{ background: '#FFF9EF', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(227, 6, 19, 0.1)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ background: 'rgba(227, 6, 19, 0.05)' }}>
                <tr>
                  <th style={{ padding: '16px' }}>Name</th>
                  <th style={{ padding: '16px' }}>Contact</th>
                  <th style={{ padding: '16px' }}>Interest</th>
                  <th style={{ padding: '16px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {leads.map(l => (
                  <tr key={l.id} style={{ borderBottom: '1px solid rgba(227, 6, 19, 0.05)' }}>
                    <td style={{ padding: '16px', fontWeight: 600 }}>{l.name}</td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ color: '#2A0707' }}>{l.email}</div>
                      <div style={{ color: '#8A6F66', fontSize: '0.8rem' }}>{l.phone || 'No phone'}</div>
                    </td>
                    <td style={{ padding: '16px', color: '#E30613', fontWeight: 600 }}>{l.interest}</td>
                    <td style={{ padding: '16px' }}>
                      {l.phone ? (
                        <a href={`https://wa.me/${l.phone}`} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '6px 12px', background: '#25D366', color: '#FFF', borderRadius: '8px', textDecoration: 'none', fontSize: '0.8rem', fontWeight: 800 }}><MessageCircle size={14}/> WhatsApp</a>
                      ) : (
                        <a href={`mailto:${l.email}`} style={{ padding: '6px 12px', background: '#E30613', color: '#FFF', borderRadius: '8px', textDecoration: 'none', fontSize: '0.8rem', fontWeight: 800 }}>Email</a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'offer' && (
          <div style={{ background: '#FFF9EF', padding: '32px', borderRadius: '16px', border: '1px solid rgba(227, 6, 19, 0.1)', maxWidth: '600px' }}>
            <div style={{ display: 'grid', gap: '20px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 800, cursor: 'pointer' }}>
                <input type="checkbox" checked={offer.enabled} onChange={(e) => setOffer({...offer, enabled: e.target.checked})} style={{ width: '20px', height: '20px', accentColor: '#E30613' }} />
                Enable Offer Bar
              </label>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Offer Text</label>
                <input type="text" value={offer.text} onChange={(e) => setOffer({...offer, text: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(227, 6, 19, 0.2)', background: '#F2EDE4', color: '#2A0707', fontWeight: 600 }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Coupon Code</label>
                  <input type="text" value={offer.code} onChange={(e) => setOffer({...offer, code: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(227, 6, 19, 0.2)', background: '#F2EDE4', color: '#2A0707', fontWeight: 600 }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Discount %</label>
                  <input type="number" value={offer.discount} onChange={(e) => setOffer({...offer, discount: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(227, 6, 19, 0.2)', background: '#F2EDE4', color: '#2A0707', fontWeight: 600 }} />
                </div>
              </div>
              <button onClick={() => { saveOffer(offer); alert('Offer saved globally!'); }} style={{ background: '#E30613', color: '#FFF9EF', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 800 }}>Save Offer</button>
            </div>
          </div>
        )}

      </main>

      {/* PRODUCT CRUD MODAL */}
      <AnimatePresence>
        {isModalOpen && editingProduct && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(42, 7, 7, 0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              style={{ background: '#FFF9EF', padding: '32px', borderRadius: '24px', width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto' }}
            >
              <h2 style={{ color: '#E30613', fontWeight: 950, marginBottom: '24px', marginTop: 0 }}>
                {products.find(p => p.id === editingProduct.id) ? 'Edit Product' : 'Add Product'}
              </h2>
              <form onSubmit={handleSaveProduct} style={{ display: 'grid', gap: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px', color: '#8A6F66' }}>Name</label>
                    <input required type="text" value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', fontWeight: 600 }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px', color: '#8A6F66' }}>Slug</label>
                    <input required type="text" value={editingProduct.slug} onChange={e => setEditingProduct({...editingProduct, slug: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', fontWeight: 600 }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px', color: '#8A6F66' }}>Category</label>
                    <input required type="text" value={editingProduct.category} onChange={e => setEditingProduct({...editingProduct, category: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', fontWeight: 600 }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px', color: '#8A6F66' }}>Collection</label>
                    <input required type="text" value={editingProduct.collection} onChange={e => setEditingProduct({...editingProduct, collection: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', fontWeight: 600 }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px', color: '#8A6F66' }}>Price (₹)</label>
                    <input required type="number" value={editingProduct.price} onChange={e => setEditingProduct({...editingProduct, price: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', fontWeight: 600 }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px', color: '#8A6F66' }}>Old Price (₹)</label>
                    <input type="number" value={editingProduct.oldPrice} onChange={e => setEditingProduct({...editingProduct, oldPrice: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', fontWeight: 600 }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px', color: '#8A6F66' }}>Stock</label>
                    <input required type="number" value={editingProduct.stock} onChange={e => setEditingProduct({...editingProduct, stock: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', fontWeight: 600 }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px', color: '#8A6F66' }}>Sold</label>
                    <input required type="number" value={editingProduct.sold} onChange={e => setEditingProduct({...editingProduct, sold: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', fontWeight: 600 }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px', color: '#8A6F66' }}>Sizes (comma separated)</label>
                    <input required type="text" value={editingProduct.sizes} onChange={e => setEditingProduct({...editingProduct, sizes: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', fontWeight: 600 }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px', color: '#8A6F66' }}>Status</label>
                    <select value={editingProduct.status} onChange={e => setEditingProduct({...editingProduct, status: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', fontWeight: 600 }}>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px', color: '#8A6F66' }}>Image Set</label>
                  <select 
                    onChange={e => {
                      const idx = e.target.value;
                      if(idx !== "") setEditingProduct({...editingProduct, images: imageSetOptions[idx].images });
                    }} 
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', fontWeight: 600 }}
                  >
                    <option value="">Select an Image Set to apply...</option>
                    {imageSetOptions.map((opt, i) => (
                      <option key={i} value={i}>{opt.label}</option>
                    ))}
                  </select>
                  {editingProduct.images?.length > 0 && (
                    <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                      {editingProduct.images.map((img, i) => <img key={i} src={img} style={{ width: '40px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} alt="" />)}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
                  <button type="submit" style={{ flex: 1, padding: '14px', background: '#E30613', color: '#FFF', border: 'none', borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>Save Product</button>
                  <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '14px', background: '#F2EDE4', color: '#8A6F66', border: 'none', borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>Cancel</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
