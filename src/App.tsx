import { useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, ChartNoAxesCombined,
  ChevronDown, CircleHelp, CreditCard, Download, ExternalLink, Eye, Gift,
  LayoutDashboard, Link2, LogOut, Menu, Package, Plus, Search, Settings,
  ShieldCheck, ShoppingBag, ShoppingCart, Users, Wallet, X
} from 'lucide-react'

type View = 'overview' | 'products' | 'affiliates' | 'orders' | 'commissions' | 'communities' | 'settings'

const navItems: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Visão geral', icon: LayoutDashboard },
  { id: 'products', label: 'Produtos', icon: Package },
  { id: 'affiliates', label: 'Afiliados', icon: Users },
  { id: 'orders', label: 'Encomendas', icon: ShoppingCart },
  { id: 'commissions', label: 'Comissões', icon: Wallet },
  { id: 'communities', label: 'Comunidades', icon: Gift },
  { id: 'settings', label: 'Definições', icon: Settings },
]

const products = [
  { name: 'Afiliado de Elite', category: 'Marketing Digital', price: '15.000 Kz', status: 'Activo', sales: 38 },
  { name: 'Método GadINBlogger', category: 'Formação online', price: '10.000 Kz', status: 'Activo', sales: 21 },
  { name: 'Método Vitalício AliExpress', category: 'Importação', price: '7.500 Kz', status: 'Rascunho', sales: 0 },
]

function App() {
  const [view, setView] = useState<View>('overview')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')

  const title = navItems.find(item => item.id === view)?.label ?? 'Visão geral'
  const filteredProducts = products.filter(product => product.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">A<span>G</span></div>
          <div><strong>ACR GADINET</strong><small>PLATAFORMA DIGITAL</small></div>
          <button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Fechar menu"><X size={19}/></button>
        </div>
        <div className="workspace-label">ESPAÇO DE TRABALHO</div>
        <div className="workspace"><div className="workspace-avatar">AG</div><div><strong>Minha plataforma</strong><small>Painel principal</small></div><ChevronDown size={15}/></div>
        <nav className="navigation">
          <span className="nav-caption">MENU PRINCIPAL</span>
          {navItems.map(item => {
            const Icon = item.icon
            return <button key={item.id} className={`nav-link ${view === item.id ? 'active' : ''}`} onClick={() => { setView(item.id); setMobileOpen(false) }}><Icon size={18}/><span>{item.label}</span>{item.id === 'orders' && <i className="nav-count">4</i>}</button>
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={18}/></div><strong>Precisa de ajuda?</strong><p>Consulte o apoio da plataforma.</p><button onClick={() => setNotice('O módulo de apoio será configurado numa próxima etapa.')}>Centro de ajuda <ArrowRight size={14}/></button></div>
          <button className="nav-link logout" onClick={() => setNotice('A autenticação será ligada ao Supabase na próxima etapa.')}><LogOut size={18}/> Terminar sessão</button>
          <div className="profile"><div className="profile-avatar">AS</div><div><strong>Administrador</strong><small>Conta principal</small></div><ChevronDown size={15}/></div>
        </div>
      </aside>

      {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Fechar menu"/>}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Abrir menu"><Menu/></button><div className="breadcrumb">Painel <span>/</span> <strong>{title}</strong></div></div>
          <div className="topbar-actions"><div className="system-status"><i/> Sistema em preparação</div><button className="icon-button notification" aria-label="Notificações" onClick={() => setNotice('Ainda não existem notificações.') }><Bell size={19}/><b/></button><div className="top-avatar">AS</div></div>
        </header>

        <div className="content">
          {notice && <div className="notice"><span>{notice}</span><button onClick={() => setNotice('')}><X size={16}/></button></div>}
          {view === 'overview' && <>
            <section className="welcome-row"><div><div className="eyebrow">SEGUNDA-FEIRA · PAINEL DE CONTROLO</div><h1>Bem-vindo à ACR GADINET <span>✦</span></h1><p>Acompanhe as vendas, os afiliados e o crescimento da sua plataforma.</p></div><button className="primary-button" onClick={() => setView('products')}><Plus size={17}/> Adicionar produto</button></section>
            <section className="stats-grid">
              <Stat icon={ShoppingBag} label="Vendas totais" value="0 Kz" trend="Aguardando dados reais" tone="gold"/>
              <Stat icon={Users} label="Afiliados activos" value="0" trend="A sua rede começa aqui" tone="blue"/>
              <Stat icon={Wallet} label="Comissões pendentes" value="0 Kz" trend="Sem comissões por liquidar" tone="purple"/>
              <Stat icon={Activity} label="Visitas à plataforma" value="0" trend="Rastreamento por configurar" tone="green"/>
            </section>
            <section className="dashboard-grid">
              <div className="panel revenue-panel"><div className="panel-heading"><div><h2>Desempenho de vendas</h2><p>Resumo da actividade da plataforma</p></div><button className="select-button">Últimos 30 dias <ChevronDown size={14}/></button></div><div className="empty-chart"><div className="chart-icon"><ChartNoAxesCombined size={25}/></div><strong>Os seus resultados aparecerão aqui</strong><p>Assim que existirem encomendas registadas, poderá acompanhar a evolução das vendas.</p><div className="chart-lines"><i/><i/><i/><i/></div></div></div>
              <div className="panel quick-panel"><div className="panel-heading"><div><h2>Acesso rápido</h2><p>Acções frequentes</p></div></div><QuickAction icon={Package} title="Cadastrar produto" detail="Adicionar uma oferta à loja" onClick={() => setView('products')}/><QuickAction icon={Users} title="Gerir afiliados" detail="Acompanhar a sua rede" onClick={() => setView('affiliates')}/><QuickAction icon={CreditCard} title="Validar pagamentos" detail="Consultar encomendas pendentes" onClick={() => setView('orders')}/><QuickAction icon={Link2} title="Configurar rastreamento" detail="Pixel e eventos de conversão" onClick={() => setView('settings')}/></div>
            </section>
            <section className="panel table-panel"><div className="panel-heading"><div><h2>Produtos em destaque</h2><p>Ofertas configuradas para a sua plataforma</p></div><button className="text-button" onClick={() => setView('products')}>Ver todos <ArrowRight size={15}/></button></div><ProductTable rows={products.slice(0,2)}/></section>
          </>}

          {view === 'products' && <><PageHeading eyebrow="CATÁLOGO" title="Gestão de produtos" description="Organize as ofertas disponíveis para clientes e afiliados." action={<button className="primary-button" onClick={() => setNotice('O formulário de criação de produtos será ligado à base de dados na próxima etapa.')}><Plus size={17}/> Novo produto</button>}/><div className="panel table-panel"><div className="table-toolbar"><div className="search-box"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar produto..."/></div><span className="muted">{filteredProducts.length} produtos</span></div><ProductTable rows={filteredProducts}/></div></>}
          {view === 'affiliates' && <ModulePlaceholder icon={Users} title="Gestão de afiliados" description="Aqui poderá aprovar afiliados, acompanhar links de divulgação, cliques, leads, vendas atribuídas e desempenho de cada parceiro." action="Configurar programa de afiliados" onClick={() => setNotice('O programa de afiliados será implementado com regras e atribuição segura no servidor.')}/>}
          {view === 'orders' && <ModulePlaceholder icon={ShoppingCart} title="Encomendas e pagamentos" description="Consulte encomendas, comprovativos enviados pelos clientes e estado de validação dos pagamentos em Kwanzas." action="Ver configuração de pagamentos" onClick={() => setView('settings')}/>}
          {view === 'commissions' && <ModulePlaceholder icon={Wallet} title="Comissões e levantamentos" description="Controle comissões pendentes, aprovadas e pagas, bem como pedidos de levantamento dos afiliados." action="Consultar regras de comissão" onClick={() => setNotice('As regras de comissão serão definidas por produto e validadas no backend.')}/>}
          {view === 'communities' && <ModulePlaceholder icon={Gift} title="Comunidades" description="Crie espaços para alunos e compradores, publique avisos e organize o acesso a grupos privados." action="Criar comunidade" onClick={() => setNotice('A criação de comunidades será ligada à base de dados.')}/>}
          {view === 'settings' && <SettingsView onNotice={setNotice}/>}
          <footer className="footer"><span>© 2026 ACR GADINET. Todos os direitos reservados.</span><span>Plataforma em desenvolvimento <i/></span></footer>
        </div>
      </main>
    </div>
  )
}

function Stat({ icon: Icon, label, value, trend, tone }: { icon: typeof Wallet; label: string; value: string; trend: string; tone: string }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-trend"><span>{trend}</span></div></div>
}
function QuickAction({ icon: Icon, title, detail, onClick }: { icon: typeof Package; title: string; detail: string; onClick: () => void }) {
  return <button className="quick-action" onClick={onClick}><div className="quick-icon"><Icon size={17}/></div><div><strong>{title}</strong><small>{detail}</small></div><ArrowUpRight size={16}/></button>
}
function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <section className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</section>
}
function ProductTable({ rows }: { rows: typeof products }) {
  return <div className="table-wrap"><table><thead><tr><th>PRODUTO</th><th>PREÇO</th><th>VENDAS</th><th>ESTADO</th><th></th></tr></thead><tbody>{rows.map((p) => <tr key={p.name}><td><div className="product-cell"><div className="product-thumb"><Package size={18}/></div><div><strong>{p.name}</strong><small>{p.category}</small></div></div></td><td className="price-cell">{p.price}</td><td>{p.sales}</td><td><span className={`status ${p.status === 'Activo' ? 'status-active' : 'status-draft'}`}>{p.status}</span></td><td><button className="row-more" aria-label={`Mais opções para ${p.name}`}><ExternalLink size={16}/></button></td></tr>)}</tbody></table>{rows.length === 0 && <div className="empty-state">Nenhum produto encontrado.</div>}</div>
}
function ModulePlaceholder({ icon: Icon, title, description, action, onClick }: { icon: typeof Package; title: string; description: string; action: string; onClick: () => void }) {
  return <><PageHeading eyebrow="GESTÃO DA PLATAFORMA" title={title} description={description}/><div className="module-empty panel"><div className="module-icon"><Icon size={28}/></div><h2>Área preparada para implementação</h2><p>{description}</p><button className="primary-button" onClick={onClick}>{action} <ArrowRight size={16}/></button></div></>
}
function SettingsView({ onNotice }: { onNotice: (s: string) => void }) {
  return <><PageHeading eyebrow="CONFIGURAÇÃO" title="Definições da plataforma" description="Dados comerciais, pagamentos e integrações."/><div className="settings-grid"><div className="panel settings-card"><div className="settings-title"><CreditCard/><div><h2>Pagamentos em Angola</h2><p>Instruções iniciais para pagamentos manuais.</p></div></div><div className="setting-line"><span>Multicaixa Express</span><strong>937 397 971</strong></div><div className="setting-line"><span>Entidade de referência</span><strong>10116</strong></div><div className="info-note"><ShieldCheck size={17}/> As referências oficiais variáveis exigem integração com um prestador de pagamentos autorizado. Não são geradas por esta versão.</div></div><div className="panel settings-card"><div className="settings-title"><Activity/><div><h2>Rastreamento e publicidade</h2><p>Integrações de análise e conversão.</p></div></div><div className="setting-line"><span>Meta Pixel</span><span className="status status-draft">Por configurar</span></div><div className="setting-line"><span>Meta Conversions API</span><span className="status status-draft">Backend necessário</span></div><div className="info-note"><ShieldCheck size={17}/> O token da Conversions API ficará protegido no servidor, nunca no código público do navegador.</div><button className="secondary-button" onClick={() => onNotice('A configuração segura das integrações será feita quando o backend estiver ligado.')}>Configurar integrações <ArrowRight size={15}/></button></div></div><div className="panel settings-card legal-note"><h2>Segurança e privacidade</h2><p>A plataforma será preparada com controlo de permissões por função, validação de pagamentos no servidor e protecção dos dados dos utilizadores. Não recolher nem armazenar dados de cartões bancários.</p></div></>
}

export default App
