import { FormEvent, useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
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
  House,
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
  { id: 1, name: 'Premium Red Tomatoes', category: 'Vegetables', price: 68, unit: 'kg', origin: 'Bogura', farmer: 'Karim Uddin', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=85', stock: 420, ownershipType: 'FARMER_OWNED', grade: 'Grade A' },
  { id: 2, name: 'Fresh Potatoes', category: 'Vegetables', price: 42, unit: 'kg', origin: 'Munshiganj', farmer: 'Salma Khatun', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=85', stock: 1200, ownershipType: 'FARM2HOME_OWNED', grade: 'Grade A' },
  { id: 3, name: 'Seasonal Mangoes', category: 'Fruits', price: 145, unit: 'kg', origin: 'Rajshahi', farmer: 'Rafiq Farm', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=85', stock: 180, ownershipType: 'FARMER_OWNED', grade: 'Premium' },
  { id: 4, name: 'Green Capsicum', category: 'Vegetables', price: 95, unit: 'kg', origin: 'Gazipur', farmer: 'Green Valley', image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=85', stock: 260, ownershipType: 'FARM2HOME_OWNED', grade: 'Grade A' },
  { id: 5, name: 'Fresh Cauliflower', category: 'Vegetables', price: 55, unit: 'piece', origin: 'Tangail', farmer: 'Hasan Mia', image: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=900&q=85', stock: 340, ownershipType: 'FARMER_OWNED', grade: 'Grade A' },
  { id: 6, name: 'Farm Eggs', category: 'Dairy & Eggs', price: 155, unit: 'dozen', origin: 'Savar', farmer: 'Mitali Poultry', image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=900&q=85', stock: 96, ownershipType: 'FARM2HOME_OWNED', grade: 'Fresh' },
]

const categories = [
  { name: 'Vegetables', count: '120+ items', icon: Sprout, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=700&q=85' },
  { name: 'Fresh Fruits', count: '85+ items', icon: Leaf, image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=700&q=85' },
  { name: 'Rice & Grains', count: '40+ items', icon: WheatIcon, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=85' },
  { name: 'Dairy & Eggs', count: '35+ items', icon: Store, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=700&q=85' },
]

type CartItem = { product: Product; quantity: number }

function WheatIcon({ size = 24 }: { size?: number }) {
  return <Leaf size={size} />
}

function SafeImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const fallback = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="100%" height="100%" fill="#edf2df"/><text x="50%" y="50%" text-anchor="middle" fill="#78933c" font-family="Arial" font-size="28">Farm2Home</text></svg>')}`
  return <img className={className} src={src} alt={alt} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallback }} />
}

function Header({ cartCount, onCartOpen, onSearch, onLogin, session, onLogout }: {
  cartCount: number
  onCartOpen: () => void
  onSearch: () => void
  onLogin: () => void
  session: { name: string; role: 'farmer' | 'individual' | 'business' } | null
  onLogout: () => void
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  return (
    <header className="header">
      <div className="nav-shell">
        <Link className="brand" to="/" aria-label="Farm2Home home">
          <span className="brand-mark"><Sprout size={23} /></span>
          <span>Farm<span>2</span>Home</span>
        </Link>
        <nav className={mobileOpen ? 'nav-links open' : 'nav-links'}>
          <Link className={location.pathname === '/' ? 'active nav-home-link' : 'nav-home-link'} to="/" aria-label="Home" onClick={() => setMobileOpen(false)}><House size={17} /><span>Home</span></Link>
          <Link className={location.pathname === '/market' ? 'active' : ''} to="/market">Shop Fresh</Link>
          <Link className={location.pathname === '/market/bids' ? 'active' : ''} to="/market/bids">B2B Bidding</Link>
          <Link to="/#how" onClick={() => setMobileOpen(false)}>How It Works</Link>
        </nav>
        <div className="nav-actions">
          <button className="icon-button" aria-label="Search" onClick={onSearch}><Search size={20} /></button>
          <button className="cart-button" onClick={onCartOpen} aria-label={`${cartCount} items in cart`}>
            <ShoppingBag size={20} /><span>{cartCount}</span>
          </button>
          {session ? (
            <div className="profile-menu">
              <button className="profile-button" onClick={() => setProfileOpen((open) => !open)} aria-expanded={profileOpen}>
                <CircleUserRound size={18} />
                <span>{session.name || 'My account'}</span>
                <ChevronDown size={14} />
              </button>
              {profileOpen && (
                <div className="profile-popover">
                  <strong>{session.name || 'My account'}</strong>
                  <span>{session.role === 'farmer' ? 'Farmer account' : session.role === 'business' ? 'Business account' : 'Individual account'}</span>
                  <button onClick={() => { setProfileOpen(false); navigate(`/dashboard/${session.role}`) }}>Open dashboard</button>
                  <button className="logout-button" onClick={() => { setProfileOpen(false); onLogout() }}>Log out</button>
                </div>
              )}
            </div>
          ) : (
            <button className="outline-button login-button" onClick={onLogin}>Log in</button>
          )}
          <button className="menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function ProductCard({ product, onAdd, onBuy }: { product: Product; onAdd: (product: Product, quantity: number) => void; onBuy: (product: Product, quantity: number) => void }) {
  const matchingListing = (JSON.parse(localStorage.getItem('farm2home-listings') || '[]') as Array<{ name: string; packSize?: number }>).find((listing) => listing.name === product.name)
  const kgProduct = product.unit === 'kg'
  const [packKg, setPackKg] = useState(matchingListing?.packSize || (kgProduct ? 0.25 : 1))
  const [packs, setPacks] = useState(1)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const quantity = kgProduct ? packKg * packs : packs
  const updatePacks = (value: number) => setPacks(Math.min(Math.floor(product.stock / (kgProduct ? packKg : 1)), Math.max(1, Number.isFinite(value) ? Math.floor(value) : 1)))
  const packLabel = kgProduct ? (packKg >= 1 ? `${packKg} kg` : `${packKg * 1000} g`) : `1 ${product.unit}`
  return (
    <>
      <article className="product-card" onClick={() => setDetailsOpen(true)}>
        <div className="product-image">
          <SafeImage src={product.image} alt={product.name} />
          <span className="fresh-pill">Fresh</span>
        </div>
        <div className="product-content">
          <div className="product-origin"><span>{product.origin}</span><BadgeCheck size={15} /></div>
          <h3>{product.name}</h3>
          <p>{product.grade} · {product.stock} {product.unit} available</p>
          <div className="product-card-footer">
            <div><strong>৳{product.price}</strong><small>/{product.unit}</small></div>
            <button type="button" onClick={(event) => { event.stopPropagation(); setDetailsOpen(true) }}>View details <ArrowRight size={15} /></button>
          </div>
        </div>
      </article>
      {detailsOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setDetailsOpen(false)}>
          <div className="product-detail-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
            <button className="detail-close" type="button" onClick={() => setDetailsOpen(false)} aria-label="Close product details"><X /></button>
            <div className="detail-image"><SafeImage src={product.image} alt={product.name} /><span className="fresh-pill">Fresh</span></div>
            <div className="detail-content">
              <div className="product-origin"><span>{product.origin}</span><BadgeCheck size={15} /></div>
              <h2>{product.name}</h2>
              <p className="detail-meta">{product.grade} · Verified local farmer · {product.stock} {product.unit} available</p>
              <div className="detail-price"><strong>৳{Math.round(product.price * quantity)}</strong><span>{kgProduct ? `${quantity * 1000 >= 1000 ? `${quantity} kg` : `${quantity * 1000} g`} total` : `${packs} ${product.unit} total`}</span></div>
              <div className="detail-selection">
                {kgProduct && (
                  <label>Pack size
                    <select value={packKg} onChange={(event) => { setPackKg(Number(event.target.value)); setPacks(1) }}>
                      {[0.25, 0.5, 1].map((size) => <option value={size} key={size}>{size >= 1 ? `${size} kg` : `${size * 1000} g`}</option>)}
                    </select>
                  </label>
                )}
                <div className="detail-quantity"><span>Quantity</span><div className="quantity-control"><button type="button" onClick={() => updatePacks(packs - 1)} aria-label="Decrease quantity">−</button><input type="number" min="1" max={Math.floor(product.stock / (kgProduct ? packKg : 1))} step="1" value={packs} onChange={(event) => updatePacks(Number(event.target.value))} aria-label={`${product.name} quantity`} /><button type="button" onClick={() => updatePacks(packs + 1)} aria-label="Increase quantity">+</button></div></div>
              </div>
              <div className="detail-actions"><button className="secondary-button" type="button" onClick={() => { onAdd(product, quantity); setDetailsOpen(false) }}><ShoppingBag size={17} />Add to cart</button><button className="primary-button" type="button" onClick={() => { onBuy(product, quantity); setDetailsOpen(false) }}>Buy now <ArrowRight size={17} /></button></div>
              <p className="detail-unit-price">৳{product.price} per {product.unit} · {packLabel} pack</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function Home({ onAdd, onBuy }: { onAdd: (product: Product, quantity: number) => void; onBuy: (product: Product, quantity: number) => void }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow"><Leaf size={16} /> Direct from local farms</div>
          <h1>Fresh From Farmers.<br /><em>Fair For Everyone.</em></h1>
          <p>Connect with verified farmers and get fresh produce delivered while every price and transaction stays transparent.</p>
          <form className="hero-search" onSubmit={(event) => {
            event.preventDefault()
            navigate(searchQuery.trim() ? `/market?q=${encodeURIComponent(searchQuery.trim())}` : '/market')
          }}>
            <Search size={20} />
            <input
              aria-label="Search products"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search for vegetables, fruits, grains..."
            />
            <button type="submit">Search</button>
          </form>
          <div className="hero-actions">
            <Link className="primary-button" to="/market">Shop Fresh Produce <ArrowRight size={18} /></Link>
            <Link className="secondary-button" to="/dashboard/farmer">Sell Your Harvest</Link>
          </div>
        </div>
        <div className="hero-visual">
          <SafeImage src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=90" alt="Farmer standing in a green field" />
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
            <Link
              className="category-card"
              to={`/market?category=${encodeURIComponent(category.name === 'Fresh Fruits' ? 'Fruits' : category.name)}`}
              key={category.name}
            >
              <SafeImage src={category.image} alt="" />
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
        <div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} onBuy={onBuy} />)}</div>
      </section>

      <section className="audience-section" id="how">
        <div className="audience-heading"><span className="section-kicker">Built for every participant</span><h2>One platform. Fairer supply chains.</h2></div>
        <div className="audience-grid">
          <article><Tractor /><span>For farmers</span><h3>Sell with more choice</h3><p>Accept direct purchases, retain ownership, store safely, and reach multiple buyers.</p><Link to="/dashboard/farmer">Farmer dashboard <ArrowRight size={16} /></Link></article>
          <article><Store /><span>For businesses</span><h3>Source at predictable scale</h3><p>Get wholesale pricing, recurring supply, and procurement support for your operation.</p><Link to="/dashboard/business">Business dashboard <ArrowRight size={16} /></Link></article>
          <article><Building2 /><span>For industries</span><h3>Plan reliable procurement</h3><p>Publish requirements, compare matched supply, and manage contracts and fulfillment.</p><Link to="/dashboard/industry">Industrial dashboard <ArrowRight size={16} /></Link></article>
        </div>
        <div className="how-steps">
          <article><span>01</span><Tractor /><h3>Farmers list produce</h3><p>Create a harvest listing with quantity, grade, and ownership preference.</p></article>
          <article><span>02</span><PackageCheck /><h3>Stock is checked</h3><p>Warehouse teams verify quality, ownership, storage, and available batches.</p></article>
          <article><span>03</span><Store /><h3>Buyers purchase</h3><p>Households, restaurants, retailers, and industries place orders or request bulk quotes.</p></article>
          <article><span>04</span><Warehouse /><h3>Delivery is tracked</h3><p>Orders move through receiving, dispatch, delivery, and transparent settlement.</p></article>
        </div>
      </section>

      <section className="storage-section">
        <div className="storage-image"><SafeImage src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85" alt="Agricultural warehouse" /><div className="storage-badge"><strong>18</strong><span>connected storage hubs</span></div></div>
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

function Market({ onAdd, onBuy }: { onAdd: (product: Product, quantity: number) => void; onBuy: (product: Product, quantity: number) => void }) {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category')
  const [category, setCategory] = useState(initialCategory || 'All')
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [locationFilter, setLocationFilter] = useState('All locations')
  const [ownershipFilter, setOwnershipFilter] = useState('All stock')
  const [sort, setSort] = useState('featured')
  const initialBuyer = searchParams.get('buyer')
  const [buyer, setBuyer] = useState(initialBuyer === 'restaurant' ? 'Restaurant' : 'Household')
  const bulkMode = buyer !== 'Household'
  const bulkLabel = buyer === 'Industrial' ? 'Industrial supply' : buyer === 'Retailer' ? 'Retail wholesale' : 'Restaurant supply'
  const shown = useMemo(() => products.filter((product) =>
    (category === 'All' || product.category === category) &&
    (locationFilter === 'All locations' || product.origin === locationFilter) &&
    (ownershipFilter === 'All stock' ||
      (ownershipFilter === 'Farm2Home-owned' && product.ownershipType === 'FARM2HOME_OWNED') ||
      (ownershipFilter === 'Farmer-owned' && product.ownershipType === 'FARMER_OWNED')) &&
    `${product.name} ${product.category} ${product.origin} ${product.farmer}`.toLowerCase().includes(query.toLowerCase())
  ).sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : a.id - b.id), [category, query, locationFilter, ownershipFilter, sort])
  return (
    <main className="market-page">
      <section className="market-hero">
        <div><span className="section-kicker">{bulkMode ? bulkLabel : 'Farm2Home marketplace'}</span><h1>{bulkMode ? 'Bulk supply,' : 'Fresh produce,'}<br />{bulkMode ? 'priced for your operation' : 'sorted for every buyer'}</h1></div>
        <div className="market-search"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the marketplace" /></div>
      </section>
      {bulkMode && (
        <section className="bulk-banner">
          <div><BadgeCheck size={24} /><span><strong>{bulkLabel}</strong><small>Minimum 50 kg · Weekly delivery · Transparent settlement</small></span></div>
          <Link className="primary-button" to="/dashboard/industry">Open procurement dashboard <ArrowRight size={17} /></Link>
        </section>
      )}
      <div className="market-toolbar">
        {['All', 'Vegetables', 'Fruits', 'Rice & Grains', 'Dairy & Eggs'].map((item) =>
          <button className={category === item ? 'selected' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>
        )}
      </div>
      <div className="market-layout">
        <aside className="filter-panel">
          <h3>Filter products</h3>
          <label>Buyer type<select value={buyer} onChange={(event) => setBuyer(event.target.value)}><option>Household</option><option>Restaurant</option><option>Retailer</option><option>Industrial</option></select></label>
          <label>Location<select value={locationFilter} onChange={(event) => setLocationFilter(event.target.value)}><option>All locations</option><option>Bogura</option><option>Rajshahi</option><option>Munshiganj</option><option>Gazipur</option><option>Tangail</option><option>Savar</option></select></label>
          <label>Ownership<select value={ownershipFilter} onChange={(event) => setOwnershipFilter(event.target.value)}><option>All stock</option><option>Farm2Home-owned</option><option>Farmer-owned</option></select></label>
          <div className="demo-note"><Leaf size={16} /> No live stock or payments are connected.</div>
        </aside>
        <div>
          <div className="result-header"><strong>{shown.length} products</strong><label className="sort-control">Sort:
            <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select>
          </label></div>
          <div className="product-grid market-grid">{shown.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} onBuy={onBuy} />)}</div>
        </div>
      </div>
    </main>
  )
}

const biddingLots = [
  { id: 'LOT-2401', product: 'Premium Red Tomatoes', farmer: 'Karim Uddin', location: 'Bogura', quantity: 600, unit: 'kg', reserve: 63, grade: 'Grade A', deadline: '22 Dec, 6:00 PM', bids: 4 },
  { id: 'LOT-2402', product: 'Fresh Potatoes', farmer: 'Salma Khatun', location: 'Munshiganj', quantity: 1200, unit: 'kg', reserve: 38, grade: 'Grade A', deadline: '23 Dec, 12:00 PM', bids: 7 },
  { id: 'LOT-2403', product: 'Seasonal Mangoes', farmer: 'Rafiq Farm', location: 'Rajshahi', quantity: 300, unit: 'kg', reserve: 132, grade: 'Premium', deadline: '24 Dec, 3:00 PM', bids: 5 },
]

function BiddingMarket({ onNotify }: { onNotify: (message: string) => void }) {
  const [selectedLot, setSelectedLot] = useState<(typeof biddingLots)[number] | null>(null)
  const [sort, setSort] = useState('highest')

  const lots = [...biddingLots].sort((a, b) => sort === 'ending' ? a.deadline.localeCompare(b.deadline) : sort === 'quantity' ? b.quantity - a.quantity : b.reserve - a.reserve)

  function submitBid(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedLot) return
    const form = new FormData(event.currentTarget)
    const bid = {
      lotId: selectedLot.id,
      company: form.get('company'),
      price: form.get('price'),
      quantity: form.get('quantity'),
      note: form.get('note'),
      submittedAt: new Date().toISOString(),
    }
    const saved = JSON.parse(localStorage.getItem('farm2home-bids') || '[]') as unknown[]
    localStorage.setItem('farm2home-bids', JSON.stringify([...saved, bid]))
    setSelectedLot(null)
    onNotify(`Bid submitted for ${selectedLot.product}.`)
  }

  return (
    <main className="bidding-page">
      <section className="bidding-hero">
        <div><span className="section-kicker">B2B middleman marketplace</span><h1>Bid directly for<br />verified farm lots</h1><p>Processors, wholesalers, exporters, and bulk buyers can submit competitive offers. The farmer chooses the final bid.</p></div>
        <div className="bidding-summary"><strong>3</strong><span>Open lots</span><div><b>16</b> active bids</div></div>
      </section>
      <div className="bidding-toolbar"><strong>Open bidding opportunities</strong><label>Sort: <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="highest">Highest reserve price</option><option value="ending">Ending soon</option><option value="quantity">Largest quantity</option></select></label></div>
      <div className="lot-grid">
        {lots.map((lot) => (
          <article className="lot-card" key={lot.id}>
            <div className="lot-head"><span>{lot.id}</span><span className="live-pill">Bidding open</span></div>
            <h2>{lot.product}</h2>
            <p>{lot.grade} · {lot.quantity.toLocaleString()} {lot.unit} · {lot.location}</p>
            <div className="farmer-line"><div className="avatar">FA</div><div><strong>{lot.farmer}</strong><span><BadgeCheck size={13} /> Verified farmer</span></div></div>
            <div className="lot-stats"><div><span>Starting / reserve</span><strong>৳{lot.reserve}/{lot.unit}</strong></div><div><span>Closing</span><strong>{lot.deadline}</strong></div></div>
            <div className="lot-footer"><span>{lot.bids} bids</span><button className="primary-button" onClick={() => setSelectedLot(lot)}>Submit bid <ArrowRight size={17} /></button></div>
          </article>
        ))}
      </div>

      {selectedLot && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelectedLot(null)}>
          <div className="modal bid-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-header"><div><span className="section-kicker">{selectedLot.id}</span><h2>Bid for {selectedLot.product}</h2></div><button onClick={() => setSelectedLot(null)}><X /></button></div>
            <div className="bid-lot-summary"><span>{selectedLot.quantity.toLocaleString()} {selectedLot.unit}</span><span>{selectedLot.location}</span><span>Reserve ৳{selectedLot.reserve}/{selectedLot.unit}</span></div>
            <form className="listing-form" onSubmit={submitBid}>
              <label>Company / buyer name<input name="company" required placeholder="e.g. Green Valley Traders" /></label>
              <div className="form-row"><label>Bid price (৳ per {selectedLot.unit})<input name="price" type="number" required min="1" placeholder={String(selectedLot.reserve + 5)} /></label><label>Quantity ({selectedLot.unit})<input name="quantity" type="number" required min="1" max={selectedLot.quantity} defaultValue={selectedLot.quantity} /></label></div>
              <label>Offer note<textarea name="note" rows={3} placeholder="Delivery terms, pickup arrangement, or payment commitment" /></label>
              <button className="primary-button form-submit" type="submit">Submit bid <ArrowRight size={18} /></button>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}

function AuthModal({ onClose, onEnter }: { onClose: () => void; onEnter: (role: 'farmer' | 'individual' | 'business') => void }) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [role, setRole] = useState<'farmer' | 'individual' | 'business'>('individual')
  const [loginError, setLoginError] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (mode === 'login') {
      const form = new FormData(event.currentTarget as HTMLFormElement)
      const loginId = String(form.get('loginId') || '').trim()
      const password = String(form.get('password') || '')
      const accounts = JSON.parse(localStorage.getItem('farm2home-accounts') || '[]') as Array<{ name: string; email: string; password: string; role: 'farmer' | 'individual' | 'business' }>
      const savedAccount = accounts.find((account) => (account.email === loginId || account.name === loginId) && account.password === password)

      if (loginId === 'admin' && password === 'admin') {
        setLoginError('')
        localStorage.setItem('farm2home-session', JSON.stringify({ loginId: 'admin', role: 'farmer', name: 'Farmer Admin' }))
        onEnter('farmer')
        return
      }
      if (savedAccount) {
        setLoginError('')
        localStorage.setItem('farm2home-session', JSON.stringify({ loginId, role: savedAccount.role, name: savedAccount.name }))
        onEnter(savedAccount.role)
        return
      }
      setLoginError('Login ID or password is incorrect.')
      return
    }
    const form = new FormData(event.currentTarget as HTMLFormElement)
    const account = {
      name: String(form.get('name') || '').trim(),
      email: String(form.get('email') || '').trim(),
      password: String(form.get('password') || ''),
      role,
    }
    const accounts = JSON.parse(localStorage.getItem('farm2home-accounts') || '[]') as typeof account[]
    const updatedAccounts = [...accounts.filter((item) => item.email !== account.email), account]
    localStorage.setItem('farm2home-accounts', JSON.stringify(updatedAccounts))
    localStorage.setItem('farm2home-session', JSON.stringify({ loginId: account.email, role: account.role, name: account.name }))
    onEnter(role)
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="auth-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div><span className="section-kicker">Demo preview</span><h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2></div>
          <button onClick={onClose} aria-label="Close login"><X /></button>
        </div>
        <div className="auth-tabs" aria-label="Account mode">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Log in</button>
          <button className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Create account</button>
        </div>
        {mode === 'signup' ? (
          <div className="role-choice" aria-label="Choose account type">
            <button className={role === 'farmer' ? 'selected' : ''} type="button" onClick={() => setRole('farmer')}><Tractor /><strong>Farmer</strong><span>Sell harvests and manage offers</span></button>
            <button className={role === 'individual' ? 'selected' : ''} type="button" onClick={() => setRole('individual')}><CircleUserRound /><strong>Individual</strong><span>Shop fresh produce for home</span></button>
            <button className={role === 'business' ? 'selected' : ''} type="button" onClick={() => setRole('business')}><Store /><strong>Business</strong><span>Source products in bulk</span></button>
          </div>
        ) : (
          <div className="demo-credentials">
            <span>Farmer account</span>
            <strong>Login ID: <b>admin</b></strong>
            <strong>Password: <b>admin</b></strong>
          </div>
        )}
        <form className="auth-form" onSubmit={submit}>
          {mode === 'signup' && <label>Full name<input name="name" required placeholder="Your name" /></label>}
          {mode === 'signup'
            ? <label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label>
            : <label>Login ID<input name="loginId" required defaultValue="admin" autoComplete="username" placeholder="admin" /></label>}
          <label>Password<input name="password" type="password" required minLength={4} defaultValue={mode === 'login' ? 'admin' : ''} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} placeholder="admin" /></label>
          {loginError && <p className="auth-error" role="alert">{loginError}</p>}
          <button className="primary-button auth-submit" type="submit">{mode === 'login' ? 'Log in' : 'Create account'} <ArrowRight size={18} /></button>
        </form>
      </div>
    </div>
  )
}

function ListingModal({ onClose, onSaved }: { onClose: () => void; onSaved: (message: string) => void }) {
  const [model, setModel] = useState('both')
  const [packSize, setPackSize] = useState(0.25)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const listing = {
      name: form.get('name'),
      category: form.get('category'),
      grade: form.get('grade'),
      quantity: form.get('quantity'),
      unit: form.get('unit'),
      price: form.get('price'),
      harvestDate: form.get('harvestDate'),
      model,
      packSize,
    }
    const saved = JSON.parse(localStorage.getItem('farm2home-listings') || '[]') as unknown[]
    localStorage.setItem('farm2home-listings', JSON.stringify([...saved, listing]))
    onClose()
    onSaved('Harvest listing saved successfully.')
  }
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header"><div><span className="section-kicker">Farmer listing</span><h2>Add a harvest</h2></div><button onClick={onClose}><X /></button></div>
        <form className="listing-form" onSubmit={submit}>
          <label>Product name<input name="name" required placeholder="e.g. Premium red tomatoes" /></label>
          <div className="form-row"><label>Category<select name="category"><option>Vegetables</option><option>Fruits</option><option>Rice & Grains</option></select></label><label>Grade<select name="grade"><option>Grade A</option><option>Grade B</option><option>Premium</option></select></label></div>
          <div className="form-row"><label>Available quantity<input name="quantity" type="number" required min="1" placeholder="500" /></label><label>Unit<select name="unit"><option>kg</option><option>piece</option><option>dozen</option></select></label></div>
          <div className="form-row"><label>Minimum / package size<select value={packSize} onChange={(event) => setPackSize(Number(event.target.value))}><option value={0.25}>250 g</option><option value={0.5}>500 g</option><option value={1}>1 kg</option></select></label><label>Customer can select<select disabled><option>250 g, 500 g, 1 kg</option></select></label></div>
          <div className="form-row"><label>Expected price (৳)<input name="price" type="number" required min="1" placeholder="65" /></label><label>Harvest date<input name="harvestDate" type="date" required /></label></div>
          <fieldset><legend>Preferred selling model</legend>
            <div className="model-options">
              <button type="button" className={model === 'direct' ? 'selected' : ''} onClick={() => setModel('direct')}><strong>Sell to Farm2Home</strong><span>Ownership transfers after acceptance</span></button>
              <button type="button" className={model === 'market' ? 'selected' : ''} onClick={() => setModel('market')}><strong>Keep ownership</strong><span>Sell through the marketplace</span></button>
              <button type="button" className={model === 'both' ? 'selected' : ''} onClick={() => setModel('both')}><strong>Accept both offers</strong><span>Choose the best transaction</span></button>
            </div>
          </fieldset>
          <button className="primary-button form-submit" type="submit">Save listing <ArrowRight size={18} /></button>
        </form>
      </div>
    </div>
  )
}

function Dashboard({ role, onNotify }: { role: string; onNotify: (message: string) => void }) {
  const [listingOpen, setListingOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [listingVersion, setListingVersion] = useState(0)
  const [farmerSection, setFarmerSection] = useState<'overview' | 'listings' | 'offers' | 'orders' | 'transactions' | 'payments'>('overview')
  const [individualSection, setIndividualSection] = useState<'overview' | 'orders' | 'payments'>('overview')
  const roleName = role === 'farmer' ? 'Farmer' : role === 'individual' ? 'Individual' : role === 'warehouse' ? 'Warehouse Manager' : role === 'industry' ? 'Industrial Buyer' : role === 'business' ? 'Business Buyer' : 'Admin'
  const metrics = role === 'warehouse'
    ? [{ label: 'Inventory on hand', value: '18,420 kg' }, { label: 'Warehouse utilization', value: '68%' }, { label: 'Awaiting inspection', value: '14 batches' }, { label: 'Spoilage risk', value: '3 alerts', tone: 'amber' as const }]
    : role === 'farmer'
      ? [{ label: 'Total earnings', value: '৳186,500' }, { label: 'Products sold', value: '3,840 kg' }, { label: 'Pending payments', value: '৳24,800', tone: 'amber' as const }, { label: 'Farmer-owned stock', value: '620 kg' }]
      : role === 'individual'
        ? [{ label: 'Orders placed', value: '8' }, { label: 'Fresh delivered', value: '36 kg' }, { label: 'Savings this month', value: '৳940' }, { label: 'Reward points', value: '1,280' }]
        : [{ label: 'Registered users', value: '2,846' }, { label: 'Active orders', value: '128' }, { label: 'Warehouse stock', value: '42.8 tonnes' }, { label: 'Pending settlements', value: '৳74,200', tone: 'amber' as const }]
  return (
    <main className="dashboard-page">
      <aside className="sidebar">
        <Link className="brand sidebar-brand" to="/"><span className="brand-mark"><Sprout size={21} /></span><span>Farm<span>2</span>Home</span></Link>
        <div className="role-switch">
          <CircleUserRound size={20} /><div><strong>{roleName}</strong><span>Local workspace</span></div>
        </div>
        <nav>
          <button className={role === 'farmer' && farmerSection === 'overview' ? 'active' : ''} onClick={() => role === 'farmer' ? setFarmerSection('overview') : onNotify('Overview is ready')}><span>Overview</span></button>
          {role === 'farmer' && <><button className={farmerSection === 'listings' ? 'active' : ''} onClick={() => setFarmerSection('listings')}><PackageCheck />My listings</button><button className={farmerSection === 'orders' ? 'active' : ''} onClick={() => setFarmerSection('orders')}><ShoppingBag />Orders</button><button className={farmerSection === 'offers' ? 'active' : ''} onClick={() => setFarmerSection('offers')}><HandCoins />B2B offers</button><button className={farmerSection === 'transactions' ? 'active' : ''} onClick={() => setFarmerSection('transactions')}><ClipboardList />Transactions</button><button className={farmerSection === 'payments' ? 'active' : ''} onClick={() => setFarmerSection('payments')}><HandCoins />Payments</button></>}
          {role === 'warehouse' && <><button onClick={() => onNotify('Inventory loaded')}><Warehouse />Inventory</button><button onClick={() => onNotify('Receiving queue loaded')}><PackageCheck />Receiving</button><button onClick={() => onNotify('Stock movements loaded')}><ClipboardList />Stock movements</button></>}
          {(role === 'admin') && <><button onClick={() => onNotify('Users loaded')}><CircleUserRound />Users</button><button onClick={() => onNotify('Inventory loaded')}><PackageCheck />Inventory</button><button onClick={() => onNotify('Warehouses loaded')}><Building2 />Warehouses</button><button onClick={() => onNotify('Payments loaded')}><HandCoins />Payments</button></>}
          {(role === 'business' || role === 'industry') && <><button onClick={() => onNotify('Marketplace loaded')}><PackageCheck />Marketplace</button><button onClick={() => onNotify('Procurement requests loaded')}><ClipboardList />Procurement requests</button><button onClick={() => onNotify('Contracts loaded')}><Building2 />Contracts</button></>}
          {role === 'individual' && <><button onClick={() => setIndividualSection('overview')}><PackageCheck />Overview</button><button className={individualSection === 'orders' ? 'active' : ''} onClick={() => setIndividualSection('orders')}><ShoppingBag />My orders</button><button className={individualSection === 'payments' ? 'active' : ''} onClick={() => setIndividualSection('payments')}><HandCoins />Payments</button></>}
        </nav>
      </aside>
      <section className="dashboard-main">
        <div className="dashboard-top"><div><span>Welcome back</span><h1>{roleName} {role === 'farmer' ? ({ overview: 'overview', listings: 'my listings', offers: 'b2b offers', orders: 'orders', transactions: 'transactions', payments: 'payments' }[farmerSection]) : role === 'individual' ? ({ overview: 'overview', orders: 'orders', payments: 'payments' }[individualSection]) : 'overview'}</h1></div><div className="notification-area"><button className="icon-button" onClick={() => setNotificationsOpen((open) => !open)} aria-label="Notifications"><Bell size={19} /></button>{role === 'farmer' && <button className="primary-button" onClick={() => setListingOpen(true)}>Add listing <ArrowRight size={17} /></button>}
          {notificationsOpen && <div className="notification-popover"><strong>Notifications</strong><span>3 payments and inventory updates are ready.</span><button onClick={() => { setNotificationsOpen(false); onNotify('All notifications marked as read') }}>Mark as read</button></div>}
        </div></div>
        <div className="metric-grid">{metrics.map((metric) => <article key={metric.label} className={`metric-card ${metric.tone || ''}`}><span>{metric.label}</span><strong>{metric.value}</strong><small>{metric.tone === 'amber' ? 'Needs attention' : 'Updated now'}</small></article>)}</div>
        {role === 'warehouse' ? <WarehousePanel onNotify={onNotify} /> : role === 'farmer' ? <FarmerPanel section={farmerSection} listingVersion={listingVersion} onNotify={onNotify} /> : role === 'industry' ? <IndustryPanel onNotify={onNotify} /> : role === 'business' ? <BusinessPanel onNotify={onNotify} /> : role === 'individual' ? <IndividualPanel section={individualSection} onNotify={onNotify} /> : <AdminPanel onNotify={onNotify} />}
      </section>
      {listingOpen && <ListingModal onClose={() => setListingOpen(false)} onSaved={(message) => { setListingVersion((version) => version + 1); setFarmerSection('listings'); onNotify(message) }} />}
    </main>
  )
}

function FarmerPanel({ section, listingVersion, onNotify }: { section: 'overview' | 'listings' | 'offers' | 'orders' | 'transactions' | 'payments'; listingVersion: number; onNotify: (message: string) => void }) {
  const [offers, setOffers] = useState([
    { id: 1, lot: 'Premium Tomatoes · 600 kg', buyer: 'Delta Agro Traders', price: 72, status: 'Pending' },
    { id: 2, lot: 'Premium Tomatoes · 600 kg', buyer: 'GreenChain Foods', price: 69, status: 'Pending' },
    { id: 3, lot: 'Premium Tomatoes · 600 kg', buyer: 'Rahman Wholesale', price: 75, status: 'Pending' },
  ])
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [withdrawMethod, setWithdrawMethod] = useState('Bank account')
  const [orderStatusState, setOrderStatusState] = useState<Record<string, string>>(() => JSON.parse(localStorage.getItem('farm2home-order-statuses') || '{}') as Record<string, string>)
  const withdrawalHistory = JSON.parse(localStorage.getItem('farm2home-withdrawals') || '[]') as Array<{ amount: number; method: string; date: string }>
  const withdrawn = withdrawalHistory.reduce((sum, item) => sum + item.amount, 0)
  const availableBalance = 24800 - withdrawn
  const highestId = offers.reduce((highest, offer) => offer.status === 'Pending' && offer.price > highest.price ? offer : highest, offers[0]).id
  const savedListings = JSON.parse(localStorage.getItem('farm2home-listings') || '[]') as Array<{
    name: string
    category: string
    grade: string
    quantity: string
    unit: string
    price: string
    harvestDate: string
    model: string
  }>

  function decide(id: number, decision: 'Accepted' | 'Rejected') {
    setOffers((current) => current.map((offer) => offer.id === id ? { ...offer, status: decision } : offer))
    const offer = offers.find((item) => item.id === id)
    onNotify(decision === 'Accepted' ? `Accepted the ৳${offer?.price}/kg B2B offer.` : 'B2B offer rejected.')
  }

  function removeListing(index: number) {
    const updated = savedListings.filter((_, listingIndex) => listingIndex !== index)
    localStorage.setItem('farm2home-listings', JSON.stringify(updated))
    onNotify('Harvest listing removed.')
  }

  if (section === 'listings') {
    const listings = [
      { name: 'Premium Red Tomatoes', category: 'Vegetables', grade: 'Grade A', quantity: '600 kg', price: '৳68/kg', harvestDate: '2026-12-18', model: 'Accept both offers', status: 'Live' },
      { name: 'Fresh Potatoes', category: 'Vegetables', grade: 'Grade A', quantity: '1,200 kg', price: '৳42/kg', harvestDate: '2026-12-15', model: 'Keep ownership', status: 'Pending inspection' },
      ...savedListings.map((listing) => ({
        name: listing.name,
        category: listing.category,
        grade: listing.grade,
        quantity: `${listing.quantity} ${listing.unit}`,
        price: `৳${listing.price}/${listing.unit}`,
        harvestDate: listing.harvestDate,
        model: listing.model === 'direct' ? 'Sell to Farm2Home' : listing.model === 'market' ? 'Keep ownership' : 'Accept both offers',
        status: 'Live',
      })),
    ]
    return (
      <div className="dashboard-grid" key={listingVersion}>
        <article className="panel wide">
          <div className="panel-heading"><div><span>Inventory</span><h3>My harvest listings</h3></div><strong className="section-count">{listings.length} listings</strong></div>
          <div className="listing-table">{listings.map((listing, index) => (
            <div className="listing-row" key={`${listing.name}-${index}`}>
              <div className="listing-name"><span className="listing-icon"><Sprout size={18} /></span><div><strong>{listing.name}</strong><small>{listing.category} · {listing.grade}</small></div></div>
              <div><span>Quantity</span><strong>{listing.quantity}</strong></div>
              <div><span>Price</span><strong>{listing.price}</strong></div>
              <div><span>Status</span><strong className={`listing-status ${listing.status === 'Live' ? 'live' : 'pending'}`}>{listing.status}</strong></div>
              {index >= 2 && <button className="listing-remove" onClick={() => removeListing(index - 2)}>Remove</button>}
            </div>
          ))}</div>
        </article>
        <article className="panel">
          <div className="panel-heading"><div><span>Listing summary</span><h3>Stock overview</h3></div></div>
          <div className="ownership-grid"><div><span>Live listings</span><strong>{listings.filter((listing) => listing.status === 'Live').length}</strong><small>Available to buyers</small></div><div><span>Awaiting review</span><strong>{listings.filter((listing) => listing.status !== 'Live').length}</strong><small>Being inspected</small></div></div>
          <div className="queue-list"><div><span>Selling model</span><strong>{listings.filter((listing) => listing.model.includes('both')).length} flexible listings</strong></div><div><span>Next harvest</span><strong>{listings[0].harvestDate}</strong></div></div>
        </article>
      </div>
    )
  }

  if (section === 'offers') {
    return (
      <article className="panel">
        <div className="panel-heading"><div><span>B2B bids</span><h3>Buyer offers</h3></div><button onClick={() => onNotify('All B2B bids refreshed')}>Refresh bids</button></div>
        <div className="bid-list">{offers.map((offer) => <div className="bid-row" key={offer.id}><div className="bid-buyer"><strong>{offer.buyer}</strong><span>{offer.lot}</span></div><div className="bid-price"><strong>৳{offer.price}/kg</strong>{offer.status === 'Pending' && offer.id === highestId && <span className="highest-pill">Highest bid</span>}</div><div className="bid-actions">{offer.status === 'Pending' ? <><button className="accept-button" onClick={() => decide(offer.id, 'Accepted')}>Accept</button><button className="reject-button" onClick={() => decide(offer.id, 'Rejected')}>Reject</button></> : <span className={`bid-status ${offer.status.toLowerCase()}`}>{offer.status}</span>}</div></div>)}</div>
      </article>
    )
  }

  if (section === 'orders') {
    type CustomerOrder = {
      id: string
      items: string[]
      total: number
      subtotal?: number
      deliveryFee?: number
      method: string
      date: string
      delivery?: { name?: string; phone?: string; address?: string; area?: string }
    }
    const savedOrders = JSON.parse(localStorage.getItem('farm2home-orders') || '[]') as CustomerOrder[]
    const fallbackOrders: CustomerOrder[] = [
      { id: 'ORD-2834', items: ['Premium Red Tomatoes · 3 kg', 'Fresh Potatoes · 4.5 kg'], subtotal: 393, deliveryFee: 0, total: 393, method: 'Cash on delivery', date: '22 Dec 2026', delivery: { name: 'Sadia Rahman', phone: '01710000001', address: 'House 12, Road 4', area: 'Dhaka' } },
      { id: 'ORD-2812', items: ['Seasonal Mangoes · 5 kg'], subtotal: 725, deliveryFee: 0, total: 725, method: 'bKash', date: '18 Dec 2026', delivery: { name: 'Rahim Uddin', phone: '01710000002', address: 'Mirpur 10', area: 'Dhaka' } },
    ]
    const orders = [...savedOrders, ...fallbackOrders.filter((fallback) => !savedOrders.some((order) => order.id === fallback.id))]

    const setOrderStatus = (orderId: string, status: string) => {
      const updated = { ...orderStatusState, [orderId]: status }
      localStorage.setItem('farm2home-order-statuses', JSON.stringify(updated))
      setOrderStatusState(updated)
      onNotify(`Order ${orderId} marked ${status.toLowerCase()}`)
    }

    return (
      <div className="dashboard-grid">
        <article className="panel wide">
          <div className="panel-heading"><div><span>Direct sales</span><h3>Customer orders</h3></div><strong className="section-count">{orders.length} orders</strong></div>
          {orders.length === 0 ? (
            <div className="empty-payment"><ShoppingBag /><strong>No customer orders</strong><span>Orders placed in the shop will appear here.</span></div>
          ) : (
            <div className="farmer-order-list">{orders.map((order) => {
              const status = orderStatusState[order.id] || 'New'
              return (
                <article className="farmer-order-card" key={order.id}>
                  <div className="farmer-order-heading"><div><span>Order</span><strong>{order.id}</strong></div><strong className={`farmer-order-status ${status.toLowerCase().replace(' ', '-')}`}>{status}</strong></div>
                  <div className="farmer-order-items">{order.items.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="farmer-order-details"><div><span>Customer</span><strong>{order.delivery?.name || 'Customer'}</strong></div><div><span>Phone</span><strong>{order.delivery?.phone || 'Not provided'}</strong></div><div><span>Address</span><strong>{order.delivery ? `${order.delivery.address || ''}, ${order.delivery.area || ''}` : 'Not provided'}</strong></div></div>
                  <div className="farmer-order-footer"><div><span>{order.method}</span><strong>৳{order.total.toLocaleString()}</strong></div><div className="farmer-order-actions">
                    {status === 'New' && <><button className="accept-button" onClick={() => setOrderStatus(order.id, 'Accepted')}>Accept</button><button className="reject-button" onClick={() => setOrderStatus(order.id, 'Rejected')}>Reject</button></>}
                    {status === 'Accepted' && <button className="accept-button" onClick={() => setOrderStatus(order.id, 'Out for delivery')}>Out for delivery</button>}
                    {status === 'Out for delivery' && <button className="accept-button" onClick={() => setOrderStatus(order.id, 'Delivered')}>Mark delivered</button>}
                    {status === 'Rejected' && <span className="bid-status rejected">Rejected</span>}
                    {status === 'Delivered' && <span className="bid-status accepted">Delivered</span>}
                  </div></div>
                </article>
              )
            })}</div>
          )}
        </article>
        <article className="panel">
          <div className="panel-heading"><div><span>Order summary</span><h3>Direct sales</h3></div></div>
          <div className="ownership-grid"><div><span>New orders</span><strong>{orders.filter((order) => (orderStatusState[order.id] || 'New') === 'New').length}</strong><small>Needs review</small></div><div><span>Active orders</span><strong>{orders.filter((order) => ['Accepted', 'Out for delivery'].includes(orderStatusState[order.id])).length}</strong><small>In progress</small></div></div>
          <div className="queue-list"><div><span>Payment types</span><strong>COD & mobile payment</strong></div><div><span>Delivery</span><strong>Update order status after dispatch</strong></div></div>
        </article>
      </div>
    )
  }

  if (section === 'transactions') {
    return (
      <div className="dashboard-grid">
        <article className="panel wide"><div className="panel-heading"><div><span>Sales activity</span><h3>Transactions</h3></div><button onClick={() => window.print()}>View statement</button></div><Table rows={[
          ['TXN-1048 · 22 Dec', 'Premium Tomatoes', '600 kg', '৳40,800', 'Completed'],
          ['TXN-1039 · 18 Dec', 'Fresh Potatoes', '1,200 kg', '৳50,400', 'Pending'],
          ['TXN-1027 · 12 Dec', 'Seasonal Mangoes', '200 kg', '৳29,000', 'Processing'],
          ['TXN-1016 · 08 Dec', 'Green Capsicum', '420 kg', '৳39,900', 'Completed'],
        ]} /></article>
        <article className="panel"><div className="panel-heading"><div><span>Payment account</span><h3>৳24,800 payable</h3></div></div><div className="settlement"><div><span>Gross sales</span><strong>৳28,500</strong></div><div><span>Storage & fees</span><strong>−৳3,700</strong></div><div className="settlement-total"><span>Net payable</span><strong>৳24,800</strong></div></div><button className="primary-button transaction-button" onClick={() => onNotify('Payment details downloaded')}>Download details</button></article>
      </div>
    )
  }

  if (section === 'payments') {
    return (
      <div className="dashboard-grid">
        <article className="panel">
          <div className="panel-heading"><div><span>Available to withdraw</span><h3>৳{availableBalance.toLocaleString()}</h3></div></div>
          <div className="balance-summary">
            <div><span>Pending settlement</span><strong>৳24,800</strong></div>
            <div><span>Withdrawn</span><strong>৳{withdrawn.toLocaleString()}</strong></div>
            <div><span>Available balance</span><strong>৳{availableBalance.toLocaleString()}</strong></div>
          </div>
          <form className="withdrawal-form" onSubmit={(event) => {
            event.preventDefault()
            const amount = Number(withdrawAmount)
            if (!Number.isFinite(amount) || amount <= 0 || amount > availableBalance) {
              onNotify('Enter a valid amount within your available balance.')
              return
            }
            const withdrawal = { amount, method: withdrawMethod, date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) }
            localStorage.setItem('farm2home-withdrawals', JSON.stringify([...withdrawalHistory, withdrawal]))
            setWithdrawAmount('')
            onNotify(`৳${amount.toLocaleString()} withdrawal request submitted.`)
          }}>
            <label>Withdrawal amount
              <input type="number" min="1" max={availableBalance} value={withdrawAmount} onChange={(event) => setWithdrawAmount(event.target.value)} placeholder="Enter amount" required />
            </label>
            <label>Payment method
              <select value={withdrawMethod} onChange={(event) => setWithdrawMethod(event.target.value)}>
                <option>Bank account</option>
                <option>bKash</option>
                <option>Nagad</option>
                <option>Rocket</option>
              </select>
            </label>
            <button className="primary-button" type="submit">Withdraw funds <ArrowRight size={16} /></button>
          </form>
        </article>
        <article className="panel">
          <div className="panel-heading"><div><span>Withdrawal history</span><h3>Recent payouts</h3></div></div>
          {withdrawalHistory.length === 0 ? (
            <div className="empty-payment"><HandCoins /><strong>No withdrawals yet</strong><span>Your payout requests will appear here.</span></div>
          ) : (
            <div className="payment-history">{[...withdrawalHistory].reverse().map((item, index) => (
              <div className="payment-history-row" key={`${item.date}-${index}`}><div><strong>৳{item.amount.toLocaleString()}</strong><span>{item.method}</span></div><span className="payment-status">Processing</span><small>{item.date}</small></div>
            ))}</div>
          )}
        </article>
      </div>
    )
  }

  return (
    <div className="dashboard-grid">
      <article className="panel wide"><div className="panel-heading"><div><span>B2B bids</span><h3>Offers for premium tomatoes</h3></div><button onClick={() => onNotify('All B2B bids refreshed')}>Refresh bids</button></div><div className="bid-list">{offers.map((offer) => <div className="bid-row" key={offer.id}><div className="bid-buyer"><strong>{offer.buyer}</strong><span>{offer.lot}</span></div><div className="bid-price"><strong>৳{offer.price}/kg</strong>{offer.status === 'Pending' && offer.id === highestId && <span className="highest-pill">Highest bid</span>}</div><div className="bid-actions">{offer.status === 'Pending' ? <><button className="accept-button" onClick={() => decide(offer.id, 'Accepted')}>Accept</button><button className="reject-button" onClick={() => decide(offer.id, 'Rejected')}>Reject</button></> : <span className={`bid-status ${offer.status.toLowerCase()}`}>{offer.status}</span>}</div></div>)}</div></article>
      <article className="panel"><div className="panel-heading"><div><span>Recent transactions</span><h3>Harvest & payments</h3></div><button onClick={() => window.print()}>View statement</button></div><Table rows={[['Tomatoes', '600 kg', 'Farm2Home purchase', '৳40,800', 'Completed'], ['Potatoes', '1,200 kg', 'Marketplace listing', '৳50,400', 'Pending'], ['Mangoes', '200 kg', 'Farmer-owned stock', '৳29,000', 'Processing']]} /></article>
      <article className="panel"><div className="panel-heading"><div><span>Next payment</span><h3>৳24,800</h3></div></div><div className="settlement"><div><span>Gross sale</span><strong>৳28,500</strong></div><div><span>Storage & fees</span><strong>−৳3,700</strong></div><div className="settlement-total"><span>Net payable</span><strong>৳24,800</strong></div></div></article>
    </div>
  )
}

function IndividualPanel({ section, onNotify }: { section: 'overview' | 'orders' | 'payments'; onNotify: (message: string) => void }) {
  const savedOrders = JSON.parse(localStorage.getItem('farm2home-orders') || '[]') as Array<{ id: string; items: string[]; total: number; method: string; date: string }>
  const defaultOrders = [
    { id: 'ORD-2834', items: ['Premium Red Tomatoes · 3 kg', 'Fresh Potatoes · 4.5 kg'], total: 393, method: 'Cash on delivery', date: '22 Dec 2026', status: 'Delivered' },
    { id: 'ORD-2812', items: ['Seasonal Mangoes · 5 kg'], total: 725, method: 'bKash', date: '18 Dec 2026', status: 'Delivered' },
  ]
  const recentOrders = [
    ...savedOrders.map((order) => ({ ...order, status: 'Processing' })),
    ...defaultOrders,
  ]

  if (section === 'payments') {
    const payments = [
      ...savedOrders.map((order) => ({ id: order.id, amount: order.total, method: order.method, date: order.date, status: 'Paid' })),
      { id: 'ORD-2812', amount: 725, method: 'bKash', date: '18 Dec 2026', status: 'Paid' },
      { id: 'ORD-2799', amount: 1420, method: 'Cash on delivery', date: '12 Dec 2026', status: 'Paid' },
    ]
    return (
      <div className="dashboard-grid">
        <article className="panel wide">
          <div className="panel-heading"><div><span>Payment history</span><h3>Your payments</h3></div></div>
          <div className="payment-history">{payments.map((payment, index) => (
            <div className="payment-history-row" key={`${payment.id}-${index}`}><div><strong>৳{payment.amount.toLocaleString()}</strong><span>{payment.method}</span></div><span className="payment-status">{payment.status}</span><small>{payment.id} · {payment.date}</small></div>
          ))}</div>
        </article>
        <article className="panel">
          <div className="panel-heading"><div><span>Available payment methods</span><h3>Checkout options</h3></div></div>
          <div className="payment-method-list"><button onClick={() => onNotify('bKash selected for future checkout')}><strong>bKash</strong><span>Pay with mobile wallet</span></button><button onClick={() => onNotify('Nagad selected for future checkout')}><strong>Nagad</strong><span>Pay with mobile wallet</span></button><button onClick={() => onNotify('Cash on delivery selected')}><strong>Cash on delivery</strong><span>Pay when items arrive</span></button></div>
        </article>
      </div>
    )
  }

  return (
    <div className="dashboard-grid">
      <article className="panel wide">
        <div className="panel-heading"><div><span>{section === 'orders' ? 'All purchases' : 'Fresh shopping'}</span><h3>{section === 'orders' ? 'My orders' : 'Recent orders'}</h3></div><Link to="/market">Shop produce <ArrowRight size={16} /></Link></div>
        {recentOrders.length === 0 ? (
          <div className="empty-payment"><ShoppingBag /><strong>No orders yet</strong><span>Add fresh products from the marketplace.</span></div>
        ) : (
          <div className="customer-order-list">{recentOrders.map((order) => (
            <div className="customer-order" key={order.id}>
              <div className="order-heading"><div><strong>{order.id}</strong><span>{order.date}</span></div><strong className="order-total">৳{order.total.toLocaleString()}</strong></div>
              <div className="order-items">{order.items.map((item) => <span key={item}>{item}</span>)}</div>
              <div className="order-footer"><span>{order.method}</span><strong className={`order-status ${order.status.toLowerCase()}`}>{order.status}</strong></div>
            </div>
          ))}</div>
        )}
      </article>
      <article className="panel">
        <div className="panel-heading"><div><span>Next delivery</span><h3>Tomorrow, 08:30</h3></div></div>
        <div className="queue-list"><div><span>Fresh basket</span><strong>Tomatoes, potatoes & eggs</strong><small>Home delivery · Cashless payment</small></div></div>
      </article>
    </div>
  )
}

function WarehousePanel({ onNotify }: { onNotify: (message: string) => void }) {
  return (
    <div className="dashboard-grid">
      <article className="panel wide"><div className="panel-heading"><div><span>Inventory ownership</span><h3>Warehouse stock</h3></div><button onClick={() => onNotify('Batch management opened')}>Manage batches</button></div><div className="ownership-grid"><div><span>Farm2Home-owned</span><strong>24,800 kg</strong><small>Company inventory</small></div><div><span>Farmer-owned</span><strong>18,020 kg</strong><small>Still awaiting sale</small></div></div><Table rows={[['F2H-BG-1042', 'Potatoes', 'Farm2Home-owned', '4,800 kg', 'A'], ['F2H-RJ-1038', 'Mangoes', 'Farmer-owned', '1,900 kg', 'Premium'], ['F2H-MN-1031', 'Tomatoes', 'Farmer-owned', '620 kg', 'A']]} /></article>
      <article className="panel"><div className="panel-heading"><div><span>Receiving queue</span><h3>14 batches</h3></div></div><div className="queue-list"><div><span>Karim Uddin</span><strong>Tomatoes · 600 kg</strong><small>Quality check pending</small></div><div><span>Salma Khatun</span><strong>Potatoes · 1,200 kg</strong><small>Weighing complete</small></div></div></article>
    </div>
  )
}

function AdminPanel({ onNotify }: { onNotify: (message: string) => void }) {
  return (
    <div className="dashboard-grid">
      <article className="panel wide"><div className="panel-heading"><div><span>Platform activity</span><h3>Orders and settlements</h3></div><button onClick={() => downloadCsv('farm2home-orders.csv', [['Order', 'Customer', 'Buyer', 'Amount', 'Status'], ['ORD-2841', 'Green Bowl Ltd.', 'Restaurant', '৳86,400', 'Processing'], ['ORD-2838', 'Rahman Industries', 'Industrial', '৳244,000', 'Confirmed'], ['ORD-2834', 'Sadia Rahman', 'Household', '৳1,840', 'Delivered']])}>Download report</button></div><Table rows={[['ORD-2841', 'Green Bowl Ltd.', 'Restaurant', '৳86,400', 'Processing'], ['ORD-2838', 'Rahman Industries', 'Industrial', '৳244,000', 'Confirmed'], ['ORD-2834', 'Sadia Rahman', 'Household', '৳1,840', 'Delivered']]} /></article>
      <article className="panel"><div className="panel-heading"><div><span>Needs review</span><h3>Operational alerts</h3></div></div><div className="queue-list"><div><span>Verification</span><strong>8 businesses awaiting review</strong></div><div><span>Warehouse</span><strong>3 temperature deviations</strong></div><div><span>Payments</span><strong>6 settlements pending</strong></div></div></article>
    </div>
  )
}

function IndustryPanel({ onNotify }: { onNotify: (message: string) => void }) {
  return (
    <div className="dashboard-grid">
      <article className="panel wide"><div className="panel-heading"><div><span>Procurement plan</span><h3>Active requirements</h3></div><button onClick={() => onNotify('New procurement requirement form opened')}>New requirement</button></div><Table rows={[['Potatoes', '10,000 kg/month', 'Grade A', 'Jan–Jun', 'Matching'], ['Tomatoes', '4,000 kg/month', 'Grade A', 'Monthly', 'Draft'], ['Rice', '25 tonnes/month', 'Dry, ≤14% moisture', 'Quarterly', 'Quoted']]} /></article>
      <article className="panel"><div className="panel-heading"><div><span>Contract status</span><h3>2 agreements</h3></div></div><div className="queue-list"><div><span>Awaiting signature</span><strong>Potato supply · 2026</strong></div><div><span>Fulfillment</span><strong>Rice contract · 62%</strong></div></div></article>
    </div>
  )
}

function BusinessPanel({ onNotify }: { onNotify: (message: string) => void }) {
  return (
    <div className="dashboard-grid">
      <article className="panel wide"><div className="panel-heading"><div><span>Bulk procurement</span><h3>Recent orders</h3></div><button onClick={() => onNotify('Quotation request sent to matching suppliers')}>Request quotation</button></div><Table rows={[['Fresh tomatoes', 'Restaurant', '300 kg', '৳20,400', 'Confirmed'], ['Potatoes', 'Retail', '1 tonne', '৳42,000', 'Processing'], ['Capsicum', 'Restaurant', '120 kg', '৳11,400', 'Delivered']]} /></article>
      <article className="panel"><div className="panel-heading"><div><span>Recurring schedule</span><h3>Next delivery</h3></div></div><div className="queue-list"><div><span>Tomorrow · 08:30</span><strong>300 kg mixed vegetables</strong><small>Dhaka kitchen supply</small></div></div></article>
    </div>
  )
}

function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function Table({ rows }: { rows: string[][] }) {
  return (
    <div className="table-wrap"><table><tbody>{rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cellIndex === 0 ? <strong>{cell}</strong> : cell}</td>)}</tr>)}</tbody></table></div>
  )
}

function CheckoutPage({ cart, onComplete, onBack }: { cart: CartItem[]; onComplete: () => void; onBack: () => void }) {
  const navigate = useNavigate()
  const [paymentMethod, setPaymentMethod] = useState('Cash on delivery')
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const deliveryFee = subtotal >= 1000 ? 0 : 80
  const total = subtotal + deliveryFee

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const delivery = {
      name: String(form.get('name') || ''),
      phone: String(form.get('phone') || ''),
      address: String(form.get('address') || ''),
      area: String(form.get('area') || ''),
      notes: String(form.get('notes') || ''),
    }
    const savedOrders = JSON.parse(localStorage.getItem('farm2home-orders') || '[]') as Array<unknown>
    const order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 8999)}`,
      items: cart.map((item) => `${item.product.name} · ${item.quantity} ${item.product.unit}`),
      subtotal,
      deliveryFee,
      total,
      method: paymentMethod,
      delivery,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    }
    localStorage.setItem('farm2home-orders', JSON.stringify([order, ...savedOrders]))
    onComplete()
    navigate('/dashboard/individual')
  }

  return (
    <main className="checkout-page">
      <button className="checkout-back" type="button" onClick={onBack}><ArrowRight size={16} /> Back to shopping</button>
      <div className="checkout-heading"><span className="section-kicker">Secure checkout</span><h1>Delivery & payment</h1></div>
      {cart.length === 0 ? (
        <div className="checkout-empty"><ShoppingBag /><h2>Your cart is empty</h2><button className="primary-button" onClick={onBack}>Browse products</button></div>
      ) : (
        <form className="checkout-layout" onSubmit={submit}>
          <section className="checkout-form">
            <div className="checkout-section-heading"><span>01</span><div><strong>Delivery details</strong><small>Where should we send your order?</small></div></div>
            <div className="form-row"><label>Full name<input name="name" required placeholder="Customer name" /></label><label>Phone number<input name="phone" type="tel" required placeholder="01XXXXXXXXX" /></label></div>
            <label>Full address<input name="address" required placeholder="House, road, and area" /></label>
            <div className="form-row"><label>City / area<select name="area"><option>Dhaka</option><option>Chattogram</option><option>Rajshahi</option><option>Khulna</option><option>Bogura</option></select></label><label>Delivery time<select name="time"><option>Anytime</option><option>Morning · 8 AM–12 PM</option><option>Afternoon · 12 PM–5 PM</option><option>Evening · 5 PM–9 PM</option></select></label></div>
            <label>Delivery notes<textarea name="notes" rows={3} placeholder="Optional delivery instructions" /></label>

            <div className="checkout-section-heading"><span>02</span><div><strong>Payment method</strong><small>Choose how you want to pay</small></div></div>
            <div className="checkout-payment-options">
              <button type="button" className={paymentMethod === 'Cash on delivery' ? 'selected' : ''} onClick={() => setPaymentMethod('Cash on delivery')}><strong>Cash on delivery</strong><span>Pay when the order arrives</span></button>
              <button type="button" className={paymentMethod === 'bKash' ? 'selected' : ''} onClick={() => setPaymentMethod('bKash')}><strong>bKash</strong><span>Pay with bKash mobile wallet</span></button>
              <button type="button" className={paymentMethod === 'Nagad' ? 'selected' : ''} onClick={() => setPaymentMethod('Nagad')}><strong>Nagad</strong><span>Pay with Nagad mobile wallet</span></button>
              <button type="button" className={paymentMethod === 'Rocket' ? 'selected' : ''} onClick={() => setPaymentMethod('Rocket')}><strong>Rocket</strong><span>Pay with Rocket mobile wallet</span></button>
            </div>
          </section>
          <aside className="order-summary">
            <h2>Order summary</h2>
            <div className="summary-items">{cart.map((item) => (
              <div className="summary-item" key={item.product.id}><SafeImage src={item.product.image} alt="" /><div><strong>{item.product.name}</strong><span>{item.quantity} {item.product.unit} × ৳{item.product.price}</span></div><strong>৳{item.product.price * item.quantity}</strong></div>
            ))}</div>
            <div className="summary-totals"><div><span>Subtotal</span><strong>৳{subtotal}</strong></div><div><span>Delivery fee</span><strong>{deliveryFee === 0 ? 'Free' : `৳${deliveryFee}`}</strong></div><div className="summary-total"><span>Total</span><strong>৳{total}</strong></div></div>
            <button className="primary-button" type="submit">{paymentMethod === 'Cash on delivery' ? 'Place COD order' : `Pay ৳${total} with ${paymentMethod}`} <ArrowRight size={17} /></button>
          </aside>
        </form>
      )}
    </main>
  )
}

function CartDrawer({ cart, open, onClose, onRemove, onQuantityChange, onCheckout }: {
  cart: CartItem[]
  open: boolean
  onClose: () => void
  onRemove: (index: number) => void
  onQuantityChange: (index: number, quantity: number) => void
  onCheckout: () => void
}) {
  if (!open) return null
  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  return (
    <div className="cart-backdrop" onMouseDown={onClose}>
      <aside className="cart-drawer" onMouseDown={(event) => event.stopPropagation()} aria-label="Shopping cart">
        <div className="cart-heading"><div><span className="section-kicker">Your cart</span><h2>{cart.length} items</h2></div><button onClick={onClose} aria-label="Close cart"><X /></button></div>
        <div className="cart-items">
          {cart.length === 0 ? <div className="empty-cart"><ShoppingBag /><strong>Your cart is empty</strong><span>Add fresh products from the marketplace.</span></div> : cart.map((item, index) => (
            <div className="cart-item" key={`${item.product.id}-${index}`}>
              <SafeImage src={item.product.image} alt="" />
              <div><strong>{item.product.name}</strong><span>{item.product.origin} · {item.product.unit}</span></div>
              <div>
                <strong>৳{item.product.price * item.quantity}</strong>
                <div className="cart-quantity">
                  <button onClick={() => onQuantityChange(index, Math.max(1, item.quantity - 1))} aria-label="Decrease quantity">−</button>
                  <input
                    type="number"
                    min="1"
                    max={item.product.stock}
                    value={item.quantity}
                    onChange={(event) => {
                      const value = Number(event.target.value)
                      onQuantityChange(index, Math.min(item.product.stock, Math.max(1, Number.isFinite(value) ? Math.floor(value) : 1)))
                    }}
                    aria-label={`${item.product.name} cart quantity`}
                  />
                  <button onClick={() => onQuantityChange(index, Math.min(item.product.stock, item.quantity + 1))} aria-label="Increase quantity">+</button>
                </div>
                <button onClick={() => onRemove(index)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && <div className="cart-footer"><div><span>Subtotal</span><strong>৳{total}</strong></div><button className="primary-button" onClick={onCheckout}>Checkout <ArrowRight size={17} /></button></div>}
      </aside>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main"><div className="footer-brand"><Link className="brand" to="/"><span className="brand-mark"><Sprout size={23} /></span><span>Farm<span>2</span>Home</span></Link><p>Fresh from farmers. Fair for everyone.</p></div><div><strong>Marketplace</strong><Link to="/market">Fresh produce</Link><Link to="/market?buyer=restaurant">Buy in bulk</Link><Link to="/market/bids">B2B bidding</Link></div><div><strong>Platform</strong><Link to="/dashboard/farmer">For farmers</Link><Link to="/dashboard/warehouse">Warehouses</Link><Link to="/dashboard/farmer">Farmer account</Link></div><div><strong>Support</strong><a href="mailto:hello@farm2home.example">Contact us</a><span>Bangladesh · 24/7 help</span></div></div>
      <div className="footer-bottom"><span>© 2026 Farm2Home. Prototype interface.</span><span>Transparent ownership · Fair settlement</span></div>
    </footer>
  )
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [session, setSession] = useState<{ name: string; role: 'farmer' | 'individual' | 'business' } | null>(() => {
    try {
      return JSON.parse(localStorage.getItem('farm2home-session') || 'null') as { name: string; role: 'farmer' | 'individual' | 'business' } | null
    } catch {
      return null
    }
  })
  const navigate = useNavigate()
  const location = useLocation()
  useEffect(() => {
    if (location.hash) {
      window.setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location.pathname, location.hash])
  const addToCart = (product: Product, quantity: number) => setCart((items) => {
    const existing = items.find((item) => item.product.id === product.id)
    if (existing) {
      return items.map((item) => item.product.id === product.id
        ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) }
        : item)
    }
    return [...items, { product, quantity }]
  })
  const buyNow = (product: Product, quantity: number) => {
    setCart([{ product, quantity }])
    setCartOpen(false)
    navigate('/checkout')
  }
  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }
  return (
    <>
      <Header
        cartCount={cart.length}
        onCartOpen={() => setCartOpen(true)}
        onSearch={() => navigate('/market')}
        onLogin={() => setAuthOpen(true)}
        session={session}
        onLogout={() => {
          localStorage.removeItem('farm2home-session')
          setSession(null)
          navigate('/')
          notify('Logged out successfully')
        }}
      />
      <Routes>
        <Route path="/" element={<Home onAdd={addToCart} onBuy={buyNow} />} />
        <Route path="/market" element={<Market onAdd={addToCart} onBuy={buyNow} />} />
        <Route path="/market/bids" element={<BiddingMarket onNotify={notify} />} />
        <Route path="/checkout" element={<CheckoutPage cart={cart} onComplete={() => setCart([])} onBack={() => navigate('/market')} />} />
        <Route path="/dashboard/:role" element={<RoleRoute onNotify={notify} />} />
        <Route path="*" element={<Home onAdd={addToCart} onBuy={buyNow} />} />
      </Routes>
      {authOpen && <AuthModal
        onClose={() => setAuthOpen(false)}
        onEnter={(role) => {
          setAuthOpen(false)
          try {
            const savedSession = JSON.parse(localStorage.getItem('farm2home-session') || 'null') as { name: string; role: 'farmer' | 'individual' | 'business' } | null
            setSession(savedSession)
          } catch {
            setSession(null)
          }
          navigate(`/dashboard/${role}`)
          notify(`${role === 'farmer' ? 'Farmer' : role === 'business' ? 'Business' : 'Individual'} account ready`)
        }}
      />}
      <CartDrawer
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={(index) => setCart((items) => items.filter((_, itemIndex) => itemIndex !== index))}
        onQuantityChange={(index, quantity) => setCart((items) => items.map((item, itemIndex) => itemIndex === index ? { ...item, quantity } : item))}
        onCheckout={() => { setCartOpen(false); navigate('/checkout') }}
      />
      {toast && <div className="toast" role="status">{toast}</div>}
      <Footer />
    </>
  )
}

function RoleRoute({ onNotify }: { onNotify: (message: string) => void }) {
  const location = useLocation()
  const role = location.pathname.split('/').pop() || 'admin'
  return <Dashboard role={role === 'admin' ? 'farmer' : role} onNotify={onNotify} />
}
