import { createRoot } from 'react-dom/client'
import { useEffect, useState, useRef, type ReactNode } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Search,
  Menu,
  MapPin,
  ShoppingCart,
  LayoutGrid,
  SlidersHorizontal,
  X,
  PackageCheck,
  Send,
  ClipboardList,
} from 'lucide-react'
import { departments, department, products, byId, featured } from './data/catalog'
import { distributedBrands } from './data/brands'
import { address, maps, phone, matchingVariant, filterProducts, useCart, labelOf } from './store'
import { Drawer, WhatsLink, ProductPanel, ProductGrid, deptLink, productLink } from './ui'
import { CartList, QuotePage } from './Cart'
import s from './App.module.css'
const links = [
  ['/', 'Inicio'],
  ['/catalogo', 'Catálogo'],
  ['/marcas', 'Marcas'],
  ['/como-cotizar', 'Cómo cotizar'],
  ['/contacto', 'Contacto'],
]
const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))].sort((a, b) =>
  a.localeCompare(b, 'es'),
)
const units = [...new Set(products.flatMap((p) => p.variants.map((v) => v.presentation)))].sort()
const brandLink = (b: string) => '/catalogo?marca=' + encodeURIComponent(b)

function SearchBox() {
  const [params] = useSearchParams()
  const location = useLocation(),
    navigate = useNavigate()
  const [value, setValue] = useState(params.get('q') || '')
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    setValue(params.get('q') || '')
    setOpen(false)
  }, [location, params])
  const results = open && value.trim() ? filterProducts(new URLSearchParams({ q: value })) : []
  return (
    <form
      role="search"
      className={s.search}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onSubmit={(e) => {
        e.preventDefault()
        setOpen(false)
        ref.current?.blur()
        navigate('/catalogo' + (value.trim() ? '?q=' + encodeURIComponent(value.trim()) : ''))
      }}
    >
      <input
        ref={ref}
        value={value}
        onChange={(e) => {
          setOpen(true)
          setValue(e.target.value)
        }}
        onFocus={() => setOpen(true)}
        placeholder="Buscar productos, marcas o claves..."
        aria-label="Buscar productos"
        autoComplete="off"
      />
      {value && (
        <button
          type="button"
          aria-label="Borrar búsqueda"
          onClick={() => {
            setValue('')
            ref.current?.focus()
          }}
        >
          <X size={18} />
        </button>
      )}
      <button type="submit" aria-label="Buscar">
        <Search size={22} />
      </button>
      {open && value.trim() && (
        <div className={s.suggest}>
          {results.slice(0, 5).map((p) => {
            const match = matchingVariant(p, value, '')
            return (
              <Link key={p.id} to={productLink(p.id, match === p.variants[0] ? '' : match.sku)}>
                <img src={p.image} alt="" />
                <div>
                  {p.name}
                  <small>
                    {p.brand} · {labelOf(match)}
                  </small>
                </div>
              </Link>
            )
          })}
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              navigate('/catalogo' + (results.length ? '?q=' + encodeURIComponent(value.trim()) : ''))
            }}
          >
            {results.length
              ? 'Ver resultados (' + results.length + ')'
              : 'Sin coincidencias · Explorar catálogo'}{' '}
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </form>
  )
}
function NavLinks() {
  return (
    <>
      {links.map(([path, title]) => (
        <NavLink key={path} to={path}>
          {title}
        </NavLink>
      ))}
    </>
  )
}
function Header() {
  const [drawer, setDrawer] = useState('')
  const [menu, setMenu] = useState(false)
  const location = useLocation()
  const count = useCart((c) => c.items.reduce((n, x) => n + x.quantity, 0))
  const dropdown = useRef<HTMLDivElement>(null)
  function close() {
    setDrawer('')
    setMenu(false)
  }
  useEffect(close, [location])
  useEffect(() => {
    const outside = (e: Event) => {
      if (!dropdown.current?.contains(e.target as Node)) setMenu(false)
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false)
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', key)
    }
  }, [])
  const depts = departments.map((d) => (
    <Link key={d.id} to={deptLink(d.id)}>
      <img src={d.image} alt="" />
      {d.name}
    </Link>
  ))
  return (
    <header className={s.header}>
      <div className={s.wrap + ' ' + s.top}>
        <button className={s.burger} aria-label="Abrir menú" onClick={() => setDrawer('Menú')}>
          <Menu />
        </button>
        <Link to="/" className={s.logo}>
          <img src="/images/logo.webp" alt="Bio Clean Green" />
        </Link>
        <SearchBox />
        <WhatsLink className={s.topWhats}>
          <span>WhatsApp</span>
        </WhatsLink>
        <button
          className={s.cartBtn}
          aria-label={'Mi cotización, ' + count + ' artículos'}
          onClick={() => setDrawer('Mi cotización')}
        >
          <ShoppingCart size={23} />
          <span>Mi cotización</span>
          <b>{count}</b>
        </button>
      </div>
      <nav className={s.nav}>
        <div className={s.wrap}>
          <div className={s.dropdown} ref={dropdown}>
            <button onClick={() => setMenu(!menu)} aria-expanded={menu}>
              <LayoutGrid size={19} />
              Departamentos <ChevronDown size={16} />
            </button>
            {menu && (
              <div className={s.menu}>
                {depts}
                <Link className={s.more} to="/departamentos">
                  Ver todos <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </div>
          <NavLinks />
          <a className={s.location} href={maps} target="_blank" rel="noreferrer">
            <MapPin size={17} />
            Cozumel, Q. Roo
          </a>
        </div>
      </nav>
      {drawer && (
        <Drawer title={drawer} close={close}>
          {drawer === 'Menú' ? (
            <nav className={s.mobileNav}>
              <NavLinks />
              <Link to="/departamentos">Departamentos</Link>
              {depts}
            </nav>
          ) : (
            <CartList close={close} />
          )}
        </Drawer>
      )}
    </header>
  )
}
function More({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className={s.more} to={to}>
      {children}
      <ArrowRight size={17} />
    </Link>
  )
}
function DepartmentGrid({ all = false }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(0)
  function move(dir: number) {
    const el = ref.current!
    const last = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2
    el.scrollTo({
      left:
        dir === 1 && last
          ? 0
          : dir === -1 && el.scrollLeft < 2
            ? el.scrollWidth
            : el.scrollLeft + dir * el.clientWidth * 0.85,
      behavior: 'smooth',
    })
  }
  return (
    <>
      {!all && (
        <div className={s.sectionHeading}>
          <h2>Departamentos</h2>
          <More to="/departamentos">Ver todos</More>
          <div className={s.arrows}>
            <button aria-label="Departamentos anteriores" disabled={pos === 0} onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <button aria-label="Siguientes departamentos" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
      )}
      <div
        ref={ref}
        onScroll={(e) => setPos(e.currentTarget.scrollLeft)}
        className={all ? s.deptGrid : s.carousel}
      >
        {departments.map((d) => (
          <Link key={d.id} to={deptLink(d.id)}>
            <div style={{ background: d.color }}>
              <img src={d.image} alt="" />
            </div>
            <span>{d.name}</span>
          </Link>
        ))}
      </div>
    </>
  )
}
function BrandRow() {
  return (
    <>
      <p>
        ¿No encontraste algún producto en nuestro catálogo? Somos distribuidores de las siguientes
        marcas. Haz clic en cada una para consultar su catálogo.
      </p>
      <div className={s.brandRow}>
        {distributedBrands.map((b) => (
          <a key={b.name} href={b.url} target="_blank" rel="noopener noreferrer">
            <img
              loading="lazy"
              alt={'Catálogo de ' + b.name + ' (abre en otra pestaña)'}
              src={b.image}
            />
          </a>
        ))}
      </div>
    </>
  )
}
function Steps() {
  return (
    <div className={s.steps}>
      <div>
        <ClipboardList />
        <h3>1. Elige tus productos</h3>
        <p>Selecciona la presentación y la cantidad. Presiona “Agregar” para armar tu lista.</p>
      </div>
      <div>
        <Send />
        <h3>2. Envía tu solicitud</h3>
        <p>
          En “Mi cotización”, completa tus datos y pulsa “Recibir cotización”. Envía el mensaje en
          WhatsApp.
        </p>
      </div>
      <div>
        <PackageCheck />
        <h3>3. Recibe tu cotización</h3>
        <p>El equipo de Bio Clean revisará tu solicitud y te responderá por correo y WhatsApp.</p>
      </div>
    </div>
  )
}
function Home() {
  return (
    <>
      <section className={s.hero}>
        <div>
          <div className={s.eyebrow}>Servicio integral desde 1996</div>
          <h1>
            Todo para la limpieza
            <br />
            de tu negocio<span>.</span>
          </h1>
          <p>Explora nuestro catálogo y solicita tu cotización por WhatsApp en pocos pasos.</p>
          <Link to="/catalogo" className={s.primary}>
            Explorar catálogo <ArrowRight size={19} />
          </Link>
        </div>
      </section>
      <section className={s.section}>
        <DepartmentGrid />
      </section>
      <section className={s.section}>
        <div className={s.sectionHeading}>
          <h2>Productos destacados</h2>
          <More to="/catalogo">Ver catálogo</More>
        </div>
        <ProductGrid list={featured} />
      </section>
      <section className={s.section}>
        <div className={s.sectionHeading}>
          <h2>Nuestras marcas</h2>
          <More to="/marcas">Ver todas</More>
        </div>
        <BrandRow />
      </section>
      <section className={s.section}>
        <h2>¿Cómo solicitar una cotización?</h2>
        <Steps />
      </section>
    </>
  )
}
function Catalog() {
  const [params, setParams] = useSearchParams()
  const [drawer, setDrawer] = useState(false)
  const items = filterProducts(params)
  const pageSize = 24
  const current = department(params.get('departamento') || '')
  const pages = Math.max(1, Math.ceil(items.length / pageSize))
  const page = Math.min(pages, Math.max(1, parseInt(params.get('pagina') || '') || 1))
  function change(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (key !== 'pagina') next.delete('pagina')
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }
  function select(key: string, label: string, values: string[]) {
    return (
      <label>
        {label}
        <select value={params.get(key) || ''} onChange={(e) => change(key, e.target.value)}>
          <option value="">Todas</option>
          {values.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
    )
  }
  const filters = (
    <div className={s.filters}>
      <h3>Departamentos</h3>
      <button aria-pressed={!current} onClick={() => change('departamento', '')}>
        Todos
      </button>
      {departments.map((d) => (
        <button key={d.id} aria-pressed={d === current} onClick={() => change('departamento', d.id)}>
          {d.name}
        </button>
      ))}
      {select('marca', 'Marca', brands)}
      {select('presentacion', 'Presentación', units)}
      <button className={s.more} onClick={() => setParams({})}>
        Limpiar filtros
      </button>
    </div>
  )
  return (
    <section className={s.page}>
      <h1>
        {params.get('q')
          ? 'Resultados para “' + params.get('q') + '”'
          : current?.name || params.get('marca') || 'Catálogo de productos'}
      </h1>
      <div className={s.catalog}>
        <aside>{filters}</aside>
        <div>
          <div className={s.toolbar}>
            <span>
              {items.length} producto{items.length !== 1 ? 's' : ''}
            </span>
            <button onClick={() => setDrawer(true)}>
              <SlidersHorizontal size={16} />
              Filtros
            </button>
            <select
              aria-label="Ordenar"
              value={params.get('orden') || ''}
              onChange={(e) => change('orden', e.target.value)}
            >
              <option value="">Orden del catálogo</option>
              <option value="az">Nombre A–Z</option>
              <option value="za">Nombre Z–A</option>
            </select>
          </div>
          {items.length ? (
            <ProductGrid
              list={items.slice((page - 1) * pageSize, page * pageSize)}
              unit={params.get('presentacion') || ''}
              term={params.get('q') || ''}
            />
          ) : (
            <div className={s.empty}>
              <Search />
              <h2>Sin resultados</h2>
              <p>Prueba otro término o cambia los filtros.</p>
              <Link to="/catalogo" className={s.primary}>
                Ver todo el catálogo
              </Link>
            </div>
          )}
          {pages > 1 && (
            <div className={s.pagination}>
              <button
                aria-label="Página anterior"
                disabled={page === 1}
                onClick={() => change('pagina', String(page - 1))}
              >
                <ChevronLeft />
              </button>
              {page} de {pages}
              <button
                aria-label="Página siguiente"
                disabled={page === pages}
                onClick={() => change('pagina', String(page + 1))}
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>
      {drawer && (
        <Drawer title="Filtros" close={() => setDrawer(false)}>
          {filters}
          <button className={s.primary} onClick={() => setDrawer(false)}>
            Ver resultados ({items.length})
          </button>
        </Drawer>
      )}
    </section>
  )
}
function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={s.page}>
      <h1>{title}</h1>
      {children}
    </section>
  )
}
const missing = (
  <Page title="Página no encontrada">
    <More to="/catalogo">Ir al catálogo</More>
  </Page>
)
function ProductPage() {
  const p = byId.get(useParams().id || '')
  const code = useSearchParams()[0].get('clave') || ''
  if (!p) return missing
  const category = department(p.departmentId)!
  return (
    <section className={s.page}>
      <Link className={s.more} to={deptLink(category.id)}>
        <ChevronLeft size={17} />
        {category.name}
      </Link>
      <ProductPanel detail key={p.id + code} p={p} term={code} />
      <h2>Más en {category.name.toLowerCase()}</h2>
      <ProductGrid
        list={products.filter((item) => item !== p && item.departmentId === p.departmentId).slice(0, 4)}
      />
    </section>
  )
}
function App() {
  const location = useLocation()
  useEffect(() => {
    document.title =
      (location.pathname === '/'
        ? 'Productos de limpieza en Cozumel'
        : document.querySelector('h1')?.textContent || 'Catálogo') + ' | Bio Clean Green'
    window.scrollTo(0, 0)
  }, [location])
  return (
    <>
      <Header />
      <main className={s.wrap}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalog />} />
          <Route path="/producto/:id" element={<ProductPage />} />
          <Route path="/cotizacion" element={<QuotePage />} />
          <Route
            path="/departamentos"
            element={
              <Page title="Departamentos">
                <DepartmentGrid all />
              </Page>
            }
          />
          <Route
            path="/marcas"
            element={
              <Page title="Nuestras marcas">
                <BrandRow />
                <h2>Marcas en nuestro catálogo</h2>
                <div className={s.brandList}>
                  {brands.map((b) => (
                    <Link key={b} to={brandLink(b)}>
                      {b} <ChevronRight size={16} />
                    </Link>
                  ))}
                </div>
              </Page>
            }
          />
          <Route
            path="/como-cotizar"
            element={
              <Page title="¿Cómo solicitar una cotización?">
                <Steps />
                <Link className={s.primary} to="/catalogo">
                  Explorar catálogo <ArrowRight size={18} />
                </Link>
              </Page>
            }
          />
          <Route
            path="/contacto"
            element={
              <Page title="Contacto">
                <div className={s.contact}>
                  <div>
                    <h2>Bio Clean Green</h2>
                    <p>Servicio integral para tu negocio desde 1996.</p>
                    <p>{address}</p>
                    <a href={maps} className={s.more} target="_blank" rel="noreferrer">
                      <MapPin size={19} />
                      Ver en Google Maps
                    </a>
                    <p>
                      Teléfono <a href={'tel:+' + phone}>+{phone}</a>
                    </p>
                    <WhatsLink className={s.primary}>Contactar por WhatsApp</WhatsLink>
                  </div>
                  <img src="/images/products/1-1.webp" alt="Equipo de Bio Clean Green en Cozumel" />
                </div>
              </Page>
            }
          />
          <Route
            path="/privacidad"
            element={
              <Page title="Aviso de privacidad">
                <div className={s.prose}>
                  <p>
                    Bio Clean Green, en {address}, utiliza tu nombre, correo electrónico, número de
                    WhatsApp y los datos de tu solicitud para preparar tu cotización y comunicarse
                    contigo.
                  </p>
                  <p>
                    Este sitio guarda en tu navegador los productos, presentaciones y cantidades de tu
                    lista hasta que la vacíes o borres los datos del sitio. No guarda tus datos de
                    contacto en esa lista.
                  </p>
                  <p>
                    Al abrir la solicitud en WhatsApp, los datos del mensaje se comparten con ese
                    servicio para preparar el chat y pueden quedar en el historial del navegador. Pulsa
                    Enviar para compartirlos con Bio Clean Green. Consulta la{' '}
                    <a
                      href="https://www.whatsapp.com/legal/privacy-policy"
                      target="_blank"
                      rel="noreferrer"
                    >
                      política de privacidad de WhatsApp
                    </a>
                    .
                  </p>
                  <p>
                    Para consultar, corregir o solicitar la eliminación de tus datos, contáctanos al +
                    {phone}.
                  </p>
                </div>
              </Page>
            }
          />
          <Route path="*" element={missing} />
        </Routes>
      </main>
      <footer className={s.footer}>
        <div className={s.wrap}>
          <div>
            <b>Bio Clean Green</b>
            <p>{address}</p>
          </div>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/contacto">Contacto</Link>
          <Link to="/privacidad">Aviso de privacidad</Link>
        </div>
      </footer>
      <WhatsLink className={s.floating} />
    </>
  )
}
createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
