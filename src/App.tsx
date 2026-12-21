import { FormEvent, useMemo, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Building2,
  ChevronDown,
  CircleUserRound,
  ClipboardList,
  HandCoins,
  HeartHandshake,
  Leaf,
  Menu,
  PackageCheck,
  Search,
  ShoppingBag,
  Sprout,
  Store,
  Tractor,
  Warehouse,
  X,
} from 'lucide-react'
import type { Product } from './types'

const products: Product[] = [
  { id: 1, name: 'Premium Red Tomatoes', category: 'Vegetables', price: 68, unit: 'kg', origin: 'Bogura', farmer: 'Karim Uddin', image: 'https://images.unsplash.com/photo-1546470427-e5ac89b3ae3a?auto=format&fit=crop&w=900&q=85', stock: 420, ownershipType: 'FARMER_OWNED', grade: 'Grade A' },
  { id: 2, name: 'Fresh Potatoes', category: 'Vegetables', price: 42, unit: 'kg', origin: 'Munshiganj', farmer: 'Salma Khatun', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=85', stock: 1200, ownershipType: 'FARM2HOME_OWNED', grade: 'Grade A' },
  { id: 3, name: 'Seasonal Mangoes', category: 'Fruits', price: 145, unit: 'kg', origin: 'Rajshahi', farmer: 'Rafiq Farm', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=85', stock: 180, ownershipType: 'FARMER_OWNED', grade: 'Premium' },
  { id: 4, name: 'Green Capsicum', category: 'Vegetables', price: 95, unit: 'kg', origin: 'Gazipur', farmer: 'Green Valley', image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=85', stock: 260, ownershipType: 'FARM2HOME_OWNED', grade: 'Grade A' },
  { id: 5, name: 'Fresh Cauliflower', category: 'Vegetables', price: 55, unit: 'piece', origin: 'Tangail', farmer: 'Hasan Mia', image: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=900&q=85', stock: 340, ownershipType: 'FARMER_OWNED', grade: 'Grade A' },
  { id: 6, name: 'Farm Eggs', category: 'Dairy & Eggs', price: 155, unit: 'dozen', origin: 'Savar', farmer: 'Mitali Poultry', image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=900&q=85', stock: 96, ownershipType: 'FARM2HOME_OWNED', grade: 'Fresh' },
]

const categories = [
  { name: 'Vegetables', count: '120+ items', icon: Sprout, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=700&q=85' },
  { name: 'Fresh Fruits', count: '85+ items', icon: Leaf, image: 'https://images.unsplash.com/photo-1619566636858-adf3ef4640b1?auto=format&fit=crop&w=700&q=85' },
  { name: 'Rice & Grains', count: '40+ items', icon: WheatIcon, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=85' },
  { name: 'Dairy & Eggs', count: '35+ items', icon: Store, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=700&q=85' },
]

function WheatIcon({ size = 24 }: { size?: number }) {
  return <Leaf size={size} />
}

function Header({ cartCount }: { cartCount: number }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  return (
    <header className="header">
      <div className="nav-shell">
        <Link className="brand" to="/" aria-label="Farm2Home home">
          <span className="brand-mark"><Sprout size={23} /></span>
          <span>Farm<span>2</span>Home</span>
        </Link>
        <nav className={mobileOpen ? 'nav-links open' : 'nav-links'}>
          <Link className={location.pathname === '/market' ? 'active' : ''} to="/market">Shop Fresh</Link>
          <Link to="/market?buyer=restaurant">Buy in Bulk</Link>
          <Link to="/dashboard/farmer">Sell Your Harvest</Link>
          <Link to="/#how">How It Works</Link>
        </nav>
        <div className="nav-actions">
          <button className="icon-button" aria-label="Search"><Search size={20} /></button>
          <Link className="cart-button" to="/market" aria-label={`${cartCount} items in cart`}>
            <ShoppingBag size={20} /><span>{cartCount}</span>
          </Link>
          <Link className="outline-button login-button" to="/dashboard/admin">Log in</Link>
          <button className="menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <span className="fresh-pill">Fresh</span>
      </div>
      <div className="product-content">
        <div className="product-origin"><span>{product.origin}</span><BadgeCheck size={15} /></div>
        <h3>{product.name}</h3>
        <p>{product.grade} · {product.stock} {product.unit} available</p>
        <div className="product-footer">
          <strong>৳{product.price}<small>/{product.unit}</small></strong>
          <button onClick={() => onAdd(product)} aria-label={`Add ${product.name} to cart`}><ShoppingBag size={18} /></button>
        </div>
      </div>
    </article>
  )
}

function Home({ onAdd }: { onAdd: (product: Product) => void }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow"><Leaf size={16} /> Direct from local farms</div>
          <h1>Fresh From Farmers.<br /><em>Fair For Everyone.</em></h1>
          <p>Connect with verified farmers and get fresh produce delivered while every price and transaction stays transparent.</p>
          <form className="hero-search" onSubmit={(event) => event.preventDefault()}>
            <Search size={20} />
            <input aria-label="Search products" placeholder="Search for vegetables, fruits, grains..." />
            <button type="submit">Search</button>
          </form>
          <div className="hero-actions">
            <Link className="primary-button" to="/market">Shop Fresh Produce <ArrowRight size={18} /></Link>
            <Link className="secondary-button" to="/dashboard/farmer">Sell Your Harvest</Link>
          </div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=90" alt="Farmer standing in a green field" />
          <div className="floating-card farmer-card">
            <div className="avatar">KA</div>
            <div><strong>Karim's Family Farm</strong><span><BadgeCheck size={14} /> Verified farmer</span></div>
          </div>
          <div className="floating-card quality-card"><PackageCheck size={20} /><div><strong>Farm-fresh</strong><span>Quality inspected</span></div></div>
        </div>
      </section>

      <section className="trust-strip">
        <div><Tractor /><span><strong>2,500+</strong>Verified farmers</span></div>
        <div><Warehouse /><span><strong>18</strong>Storage hubs</span></div>
        <div><HandCoins /><span><strong>Transparent</strong>Farmer settlement</span></div>
        <div><HeartHandshake /><span><strong>Fair & fresh</strong>Every harvest</span></div>
      </section>

      <section className="section" id="shop">
        <div className="section-heading">
          <div><span className="section-kicker">Shop by category</span><h2>Fresh picks for every need</h2></div>
          <Link to="/market">View all categories <ArrowRight size={17} /></Link>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link className="category-card" to="/market" key={category.name}>
              <img src={category.image} alt="" />
              <div className="category-overlay"><category.icon size={22} /><strong>{category.name}</strong><span>{category.count}</span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section featured">
        <div className="section-heading">
          <div><span className="section-kicker">Today's harvest</span><h2>Featured fresh products</h2></div>
          <Link to="/market">Browse marketplace <ArrowRight size={17} /></Link>
        </div>
        <div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div>
      </section>

      <section className="audience-section" id="how">
        <div className="audience-heading"><span className="section-kicker">Built for every participant</span><h2>One platform. Fairer supply chains.</h2></div>
        <div className="audience-grid">
          <article><Tractor /><span>For farmers</span><h3>Sell with more choice</h3><p>Accept direct purchases, retain ownership, store safely, and reach multiple buyers.</p><Link to="/dashboard/farmer">Farmer dashboard <ArrowRight size={16} /></Link></article>
          <article><Store /><span>For businesses</span><h3>Source at predictable scale</h3><p>Get wholesale pricing, recurring supply, and procurement support for your operation.</p><Link to="/dashboard/business">Business dashboard <ArrowRight size={16} /></Link></article>
          <article><Building2 /><span>For industries</span><h3>Plan reliable procurement</h3><p>Publish requirements, compare matched supply, and manage contracts and fulfillment.</p><Link to="/dashboard/industry">Industrial dashboard <ArrowRight size={16} /></Link></article>
        </div>
      </section>

      <section className="storage-section">
        <div className="storage-image"><img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85" alt="Agricultural warehouse" /><div className="storage-badge"><strong>18</strong><span>connected storage hubs</span></div></div>
        <div className="storage-content">
          <span className="section-kicker">Protected at every step</span>
          <h2>From harvest to doorstep, stock stays visible</h2>
          <p>Batch-level inventory separates company-owned produce from farmer-owned stock, protecting ownership and transparent settlement.</p>
          <ul><li><BadgeCheck /> Traceable inventory and quality records</li><li><BadgeCheck /> Product-specific storage conditions</li><li><BadgeCheck /> Clear pickup, transfer, and delivery records</li></ul>
          <Link className="primary-button" to="/dashboard/warehouse">Explore warehouse operations <ArrowRight size={18} /></Link>
        </div>
      </section>
    </main>
  )
}

function Market({ onAdd }: { onAdd: (product: Product) => void }) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const shown = useMemo(() => products.filter((product) =>
    (category === 'All' || product.category === category) &&
    product.name.toLowerCase().includes(query.toLowerCase())
  ), [category, query])
  return (
    <main className="market-page">
      <section className="market-hero">
        <div><span className="section-kicker">Farm2Home marketplace</span><h1>Fresh produce,<br />sorted for every buyer</h1></div>
        <div className="market-search"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the marketplace" /></div>
      </section>
      <div className="market-toolbar">
        {['All', 'Vegetables', 'Fruits', 'Rice & Grains', 'Dairy & Eggs'].map((item) =>
          <button className={category === item ? 'selected' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>
        )}
      </div>
      <div className="market-layout">
        <aside className="filter-panel">
          <h3>Filter products</h3>
          <label>Buyer type<select><option>Household</option><option>Restaurant</option><option>Retailer</option><option>Industrial</option></select></label>
          <label>Location<select><option>All locations</option><option>Bogura</option><option>Rajshahi</option><option>Munshiganj</option></select></label>
          <label>Ownership<select><option>All stock</option><option>Farm2Home-owned</option><option>Farmer-owned</option></select></label>
          <div className="demo-note"><Leaf size={16} /> Demo catalog. No live stock or payments are connected.</div>
        </aside>
        <div>
          <div className="result-header"><strong>{shown.length} products</strong><button>Sort: Featured <ChevronDown size={15} /></button></div>
          <div className="product-grid market-grid">{shown.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div>
        </div>
      </div>
    </main>
  )
}

function ListingModal({ onClose }: { onClose: () => void }) {
  const [model, setModel] = useState('both')
  function submit(event: FormEvent) {
    event.preventDefault()
    onClose()
  }
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header"><div><span className="section-kicker">Farmer listing</span><h2>Add a harvest</h2></div><button onClick={onClose}><X /></button></div>
        <form className="listing-form" onSubmit={submit}>
          <label>Product name<input required placeholder="e.g. Premium red tomatoes" /></label>
          <div className="form-row"><label>Category<select><option>Vegetables</option><option>Fruits</option><option>Rice & Grains</option></select></label><label>Grade<select><option>Grade A</option><option>Grade B</option><option>Premium</option></select></label></div>
          <div className="form-row"><label>Available quantity<input type="number" required min="1" placeholder="500" /></label><label>Unit<select><option>kg</option><option>piece</option><option>dozen</option></select></label></div>
          <div className="form-row"><label>Expected price (৳)<input type="number" required min="1" placeholder="65" /></label><label>Harvest date<input type="date" required /></label></div>
          <fieldset><legend>Preferred selling model</legend>
            <div className="model-options">
              <button type="button" className={model === 'direct' ? 'selected' : ''} onClick={() => setModel('direct')}><strong>Sell to Farm2Home</strong><span>Ownership transfers after acceptance</span></button>
              <button type="button" className={model === 'market' ? 'selected' : ''} onClick={() => setModel('market')}><strong>Keep ownership</strong><span>Sell through the marketplace</span></button>
              <button type="button" className={model === 'both' ? 'selected' : ''} onClick={() => setModel('both')}><strong>Accept both offers</strong><span>Choose the best transaction</span></button>
            </div>
          </fieldset>
          <button className="primary-button form-submit" type="submit">Save demo listing <ArrowRight size={18} /></button>
        </form>
      </div>
    </div>
  )
}

function Dashboard({ role }: { role: string }) {
  const [listingOpen, setListingOpen] = useState(false)
  const roleName = role === 'farmer' ? 'Farmer' : role === 'warehouse' ? 'Warehouse Manager' : role === 'industry' ? 'Industrial Buyer' : role === 'business' ? 'Business Buyer' : 'Admin'
  const metrics = role === 'warehouse'
    ? [{ label: 'Inventory on hand', value: '18,420 kg' }, { label: 'Warehouse utilization', value: '68%' }, { label: 'Awaiting inspection', value: '14 batches' }, { label: 'Spoilage risk', value: '3 alerts', tone: 'amber' as const }]
    : role === 'farmer'
      ? [{ label: 'Total earnings', value: '৳186,500' }, { label: 'Products sold', value: '3,840 kg' }, { label: 'Pending payments', value: '৳24,800', tone: 'amber' as const }, { label: 'Farmer-owned stock', value: '620 kg' }]
      : [{ label: 'Registered users', value: '2,846' }, { label: 'Active orders', value: '128' }, { label: 'Warehouse stock', value: '42.8 tonnes' }, { label: 'Pending settlements', value: '৳74,200', tone: 'amber' as const }]
  return (
    <main className="dashboard-page">
      <aside className="sidebar">
        <Link className="brand sidebar-brand" to="/"><span className="brand-mark"><Sprout size={21} /></span><span>Farm<span>2</span>Home</span></Link>
        <div className="role-switch">
          <CircleUserRound size={20} /><div><strong>{roleName}</strong><span>Demo workspace</span></div>
        </div>
        <nav>
          <Link className="active" to="#"><span>Overview</span></Link>
          {role === 'farmer' && <><Link to="#"><PackageCheck />My listings</Link><Link to="#"><HandCoins />Offers</Link><Link to="#"><ClipboardList />Transactions</Link></>}
          {role === 'warehouse' && <><Link to="#"><Warehouse />Inventory</Link><Link to="#"><PackageCheck />Receiving</Link><Link to="#"><ClipboardList />Stock movements</Link></>}
          {(role === 'admin') && <><Link to="#"><CircleUserRound />Users</Link><Link to="#"><PackageCheck />Inventory</Link><Link to="#"><Building2 />Warehouses</Link><Link to="#"><HandCoins />Payments</Link></>}
          {(role === 'business' || role === 'industry') && <><Link to="#"><PackageCheck />Marketplace</Link><Link to="#"><ClipboardList />Procurement requests</Link><Link to="#"><Building2 />Contracts</Link></>}
        </nav>
      </aside>
      <section className="dashboard-main">
        <div className="dashboard-top"><div><span>Welcome back</span><h1>{roleName} overview</h1></div><div><button className="icon-button"><Bell size={19} /></button>{role === 'farmer' && <button className="primary-button" onClick={() => setListingOpen(true)}>Add listing <ArrowRight size={17} /></button>}</div></div>
        <div className="metric-grid">{metrics.map((metric) => <article key={metric.label} className={`metric-card ${metric.tone || ''}`}><span>{metric.label}</span><strong>{metric.value}</strong><small>{metric.tone === 'amber' ? 'Needs attention' : 'Updated now'}</small></article>)}</div>
        {role === 'warehouse' ? <WarehousePanel /> : role === 'farmer' ? <FarmerPanel /> : role === 'industry' ? <IndustryPanel /> : role === 'business' ? <BusinessPanel /> : <AdminPanel />}
      </section>
      {listingOpen && <ListingModal onClose={() => setListingOpen(false)} />}
    </main>
  )
}

function FarmerPanel() {
  return (
    <div className="dashboard-grid">
      <article className="panel wide"><div className="panel-heading"><div><span>Recent transactions</span><h3>Harvest & payments</h3></div><button>View statement</button></div><Table rows={[['Tomatoes', '600 kg', 'Farm2Home purchase', '৳40,800', 'Completed'], ['Potatoes', '1,200 kg', 'Marketplace listing', '৳50,400', 'Pending'], ['Mangoes', '200 kg', 'Farmer-owned stock', '৳29,000', 'Processing']]} /></article>
      <article className="panel"><div className="panel-heading"><div><span>Next payment</span><h3>৳24,800</h3></div></div><div className="settlement"><div><span>Gross sale</span><strong>৳28,500</strong></div><div><span>Storage & fees</span><strong>−৳3,700</strong></div><div className="settlement-total"><span>Net payable</span><strong>৳24,800</strong></div></div></article>
    </div>
  )
}

function WarehousePanel() {
  return (
    <div className="dashboard-grid">
      <article className="panel wide"><div className="panel-heading"><div><span>Inventory ownership</span><h3>Warehouse stock</h3></div><button>Manage batches</button></div><div className="ownership-grid"><div><span>Farm2Home-owned</span><strong>24,800 kg</strong><small>Company inventory</small></div><div><span>Farmer-owned</span><strong>18,020 kg</strong><small>Still awaiting sale</small></div></div><Table rows={[['F2H-BG-1042', 'Potatoes', 'Farm2Home-owned', '4,800 kg', 'A'], ['F2H-RJ-1038', 'Mangoes', 'Farmer-owned', '1,900 kg', 'Premium'], ['F2H-MN-1031', 'Tomatoes', 'Farmer-owned', '620 kg', 'A']]} /></article>
      <article className="panel"><div className="panel-heading"><div><span>Receiving queue</span><h3>14 batches</h3></div></div><div className="queue-list"><div><span>Karim Uddin</span><strong>Tomatoes · 600 kg</strong><small>Quality check pending</small></div><div><span>Salma Khatun</span><strong>Potatoes · 1,200 kg</strong><small>Weighing complete</small></div></div></article>
    </div>
  )
}

function AdminPanel() {
  return (
    <div className="dashboard-grid">
      <article className="panel wide"><div className="panel-heading"><div><span>Platform activity</span><h3>Orders and settlements</h3></div><button>Download report</button></div><Table rows={[['ORD-2841', 'Green Bowl Ltd.', 'Restaurant', '৳86,400', 'Processing'], ['ORD-2838', 'Rahman Industries', 'Industrial', '৳244,000', 'Confirmed'], ['ORD-2834', 'Sadia Rahman', 'Household', '৳1,840', 'Delivered']]} /></article>
      <article className="panel"><div className="panel-heading"><div><span>Needs review</span><h3>Operational alerts</h3></div></div><div className="queue-list"><div><span>Verification</span><strong>8 businesses awaiting review</strong></div><div><span>Warehouse</span><strong>3 temperature deviations</strong></div><div><span>Payments</span><strong>6 settlements pending</strong></div></div></article>
    </div>
  )
}

function IndustryPanel() {
  return (
    <div className="dashboard-grid">
      <article className="panel wide"><div className="panel-heading"><div><span>Procurement plan</span><h3>Active requirements</h3></div><button>New requirement</button></div><Table rows={[['Potatoes', '10,000 kg/month', 'Grade A', 'Jan–Jun', 'Matching'], ['Tomatoes', '4,000 kg/month', 'Grade A', 'Monthly', 'Draft'], ['Rice', '25 tonnes/month', 'Dry, ≤14% moisture', 'Quarterly', 'Quoted']]} /></article>
      <article className="panel"><div className="panel-heading"><div><span>Contract status</span><h3>2 agreements</h3></div></div><div className="queue-list"><div><span>Awaiting signature</span><strong>Potato supply · 2026</strong></div><div><span>Fulfillment</span><strong>Rice contract · 62%</strong></div></div></article>
    </div>
  )
}

function BusinessPanel() {
  return (
    <div className="dashboard-grid">
      <article className="panel wide"><div className="panel-heading"><div><span>Bulk procurement</span><h3>Recent orders</h3></div><button>Request quotation</button></div><Table rows={[['Fresh tomatoes', 'Restaurant', '300 kg', '৳20,400', 'Confirmed'], ['Potatoes', 'Retail', '1 tonne', '৳42,000', 'Processing'], ['Capsicum', 'Restaurant', '120 kg', '৳11,400', 'Delivered']]} /></article>
      <article className="panel"><div className="panel-heading"><div><span>Recurring schedule</span><h3>Next delivery</h3></div></div><div className="queue-list"><div><span>Tomorrow · 08:30</span><strong>300 kg mixed vegetables</strong><small>Dhaka kitchen supply</small></div></div></article>
    </div>
  )
}

function Table({ rows }: { rows: string[][] }) {
  return (
    <div className="table-wrap"><table><tbody>{rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cellIndex === 0 ? <strong>{cell}</strong> : cell}</td>)}</tr>)}</tbody></table></div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main"><div className="footer-brand"><Link className="brand" to="/"><span className="brand-mark"><Sprout size={23} /></span><span>Farm<span>2</span>Home</span></Link><p>Fresh from farmers. Fair for everyone.</p></div><div><strong>Marketplace</strong><Link to="/market">Fresh produce</Link><Link to="/market">Buy in bulk</Link><Link to="/dashboard/industry">Industrial supply</Link></div><div><strong>Platform</strong><Link to="/dashboard/farmer">For farmers</Link><Link to="/dashboard/warehouse">Warehouses</Link><Link to="/dashboard/admin">Admin portal</Link></div><div><strong>Support</strong><a href="mailto:hello@farm2home.example">Contact us</a><span>Bangladesh · 24/7 help</span></div></div>
      <div className="footer-bottom"><span>© 2026 Farm2Home. Prototype interface.</span><span>Transparent ownership · Fair settlement</span></div>
    </footer>
  )
}

export default function App() {
  const [cart, setCart] = useState<Product[]>([])
  const addToCart = (product: Product) => setCart((items) => [...items, product])
  return (
    <>
      <Header cartCount={cart.length} />
      <Routes>
        <Route path="/" element={<Home onAdd={addToCart} />} />
        <Route path="/market" element={<Market onAdd={addToCart} />} />
        <Route path="/dashboard/:role" element={<RoleRoute />} />
        <Route path="*" element={<Home onAdd={addToCart} />} />
      </Routes>
      <Footer />
    </>
  )
}

function RoleRoute() {
  const location = useLocation()
  const role = location.pathname.split('/').pop() || 'admin'
  return <Dashboard role={role} />
}
