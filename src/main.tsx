import { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { journals, sourceSnapshot, sourceSummary, type Journal } from './data/journals'
import './styles.css'

type Filter = '全部' | '中文经济学' | '英文SSCI候选' | 'PDF目录'

const normalizeQuery = (value: string) => value.toLowerCase().replace(/\s+/g, '')

function InkMascot() {
  return (
    <svg className="ink-mascot" viewBox="0 0 240 220" aria-label="手绘小书生插画" role="img">
      <path className="ink-line" d="M44 177c25-27 76-33 129-16 18 6 29 15 34 25" />
      <path className="ink-line light" d="M19 193c46-8 94-5 155 5 16 3 35 3 49-1" />
      <path className="ink-line" d="M91 63c-11-17-4-38 14-46 19-8 42 3 44 24 2 21-16 38-37 37-9 0-16-5-21-15Z" />
      <path className="ink-line" d="M90 64c-13 6-24 19-24 34 0 17 16 33 35 37 26 5 53-11 57-33 3-17-10-32-24-38" />
      <path className="ink-line" d="M104 95c8 7 16 9 27 6" />
      <path className="ink-line" d="M112 100c-4 11-2 21 7 27" />
      <circle className="cheek" cx="91" cy="85" r="8" /><circle className="cheek" cx="140" cy="82" r="8" />
      <circle className="eye" cx="101" cy="82" r="3" /><circle className="eye" cx="130" cy="80" r="3" />
      <path className="ink-line" d="M80 63c-10-13-14-28-11-43 11 7 21 10 33 11" />
      <path className="ink-line" d="M67 20c23 8 51 7 77-2-2 15-10 23-20 29" />
      <path className="ink-line" d="M75 128c-19 15-22 35-18 59M145 127c19 15 24 34 20 61" />
      <path className="ink-line" d="M57 178c-10-7-23-10-34-7 9 12 19 17 34 17M164 180c13-8 24-8 38-3-7 12-20 17-38 15" />
      <path className="ink-line light" d="M21 32c22 6 37 3 54-11M184 49c18-1 29-7 40-18M179 125c22 7 34 19 42 34" />
      <path className="watercolor-leaf" d="M35 112c-17-8-20-23-11-33 17 1 28 12 26 26-2 8-7 10-15 7Z" />
      <path className="watercolor-leaf blue" d="M189 101c13-14 27-13 35-1-3 14-14 23-28 22-8-1-11-8-7-21Z" />
    </svg>
  )
}

function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('全部')
  const [language, setLanguage] = useState('全部语言')
  const [tier, setTier] = useState('全部层级')
  const [sortBy, setSortBy] = useState('推荐排序')
  const [selectedId, setSelectedId] = useState(journals[0]?.id ?? '')
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [showSources, setShowSources] = useState(false)

  const filtered = useMemo(() => {
    const q = normalizeQuery(query)
    const result = journals.filter((journal) => {
      const matchesQuery = !q || [journal.name, ...journal.aliases, journal.publisher, journal.issn, journal.eissn]
        .filter(Boolean).some((value) => normalizeQuery(String(value)).includes(q))
      const matchesFilter = filter === '全部'
        || (filter === '中文经济学' && journal.language === '中文' && journal.kind === 'economics')
        || (filter === '英文SSCI候选' && journal.language === '英文')
        || (filter === 'PDF目录' && journal.dataStatus === '目录记录')
      const matchesLanguage = language === '全部语言' || journal.language === language
      const matchesTier = tier === '全部层级' || journal.directoryTier === tier
      return matchesQuery && matchesFilter && matchesLanguage && matchesTier
    })
    if (sortBy === '名称') return [...result].sort((a, b) => a.name.localeCompare(b.name))
    if (sortBy === '待核验优先') return [...result].sort((a, b) => Number(a.dataStatus === '目录记录') - Number(b.dataStatus === '目录记录'))
    return result
  }, [query, filter, language, tier, sortBy])

  const selected = journals.find((journal) => journal.id === selectedId) ?? filtered[0]
  const compareJournals = journals.filter((journal) => compareIds.includes(journal.id))

  const toggleCompare = (journal: Journal) => {
    setCompareIds((current) => current.includes(journal.id)
      ? current.filter((id) => id !== journal.id)
      : current.length < 3 ? [...current, journal.id] : current)
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand-lockup">
          <div className="brand-seal" aria-hidden="true">经纬</div>
          <div>
            <div className="brand-name">经纬刊库</div>
            <div className="brand-subtitle">JOURNAL ATLAS · ECONOMICS</div>
          </div>
        </div>
        <nav className="nav-links" aria-label="主导航">
          <button className="nav-link active" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>查期刊</button>
          <button className="nav-link" onClick={() => document.getElementById('method')?.scrollIntoView({ behavior: 'smooth' })}>数据边界</button>
          <button className="nav-link" onClick={() => document.getElementById('sources')?.scrollIntoView({ behavior: 'smooth' })}>来源清单</button>
        </nav>
        <div className="header-note"><span className="pulse-dot" />公开版 · 无需登录</div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span>一纸在手</span><i /> <span>先核后投</span></div>
            <h1>把期刊信息，<em>查得有据</em></h1>
            <p className="hero-intro">面向经济学研究者的公开期刊档案。搜索名称、ISSN 或出版社，快速看清来源、投稿费用、审稿周期和适配判断。</p>
            <div className="search-wrap">
              <span className="search-icon" aria-hidden="true">⌕</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="试试搜索：经济研究 / American Economic Review / ISSN" aria-label="搜索期刊" />
              {query && <button className="clear-button" onClick={() => setQuery('')} aria-label="清除搜索">×</button>}
              <div className="search-hint">{filtered.length} 条可检索记录</div>
            </div>
            <div className="hero-tags"><span>193 条 PDF 目录记录</span><span>{sourceSummary.cssciCandidates} 条中文候选</span><span>数据截至 {sourceSnapshot}</span></div>
          </div>
          <div className="hero-art"><div className="art-stamp">卷<br />首</div><InkMascot /><div className="brush-script">查有来处 · 投有方向</div></div>
        </section>

        <section className="workspace" aria-label="期刊检索工作区">
          <div className="filter-panel">
            <div className="filter-tabs" role="tablist" aria-label="期刊范围">
              {(['全部', '中文经济学', '英文SSCI候选', 'PDF目录'] as Filter[]).map((item) => <button key={item} className={`filter-tab ${filter === item ? 'selected' : ''}`} onClick={() => setFilter(item)}>{item}</button>)}
            </div>
            <div className="filter-selects">
              <label>语种<select value={language} onChange={(event) => setLanguage(event.target.value)}><option>全部语言</option><option>中文</option><option>英文</option></select></label>
              <label>目录层级<select value={tier} onChange={(event) => setTier(event.target.value)}><option>全部层级</option><option>Top Tier</option><option>A1</option><option>A2</option><option>A3</option><option>CSSCI候选</option></select></label>
              <label>排序<select value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option>推荐排序</option><option>名称</option><option>待核验优先</option></select></label>
            </div>
          </div>

          <div className="content-grid">
            <section className="results-column">
              <div className="results-head"><div><span className="section-kicker">THE INDEX</span><h2>期刊档案</h2></div><span className="result-count">显示 {filtered.length} / {journals.length}</span></div>
              <div className="notice-strip"><span className="notice-mark">!</span><span>目录分级、SSCI/CSSCI 状态、费用与周期分别来自不同证据层。每条记录都保留核验入口，适合做投稿前的第一轮筛选。</span></div>
              <div className="journal-list">
                {filtered.slice(0, 80).map((journal) => <JournalCard key={journal.id} journal={journal} selected={selected?.id === journal.id} compared={compareIds.includes(journal.id)} onOpen={() => setSelectedId(journal.id)} onCompare={() => toggleCompare(journal)} />)}
                {!filtered.length && <div className="empty-state"><div className="empty-seal">无</div><h3>没有找到这本刊物</h3><p>试试简称、英文名或 ISSN。也可以清空筛选后浏览完整目录。</p><button onClick={() => { setQuery(''); setFilter('全部'); setLanguage('全部语言'); setTier('全部层级') }}>清除全部筛选</button></div>}
              </div>
              {filtered.length > 80 && <div className="list-footnote">当前先展示前 80 条，缩小关键词或筛选范围即可继续浏览。完整目录已随本站构建。</div>}
            </section>

            <aside className="detail-column">
              {selected ? <DetailPanel journal={selected} compared={compareIds.includes(selected.id)} onCompare={() => toggleCompare(selected)} /> : <div className="detail-placeholder">从左侧选择一本期刊<br /><small>这里会展开完整档案</small></div>}
            </aside>
          </div>
        </section>

        <section className="method-section" id="method">
          <div className="method-title"><span className="section-kicker">HOW TO READ</span><h2>每一个结论，都标出它的来处</h2><p>我们把“目录分级”“官方元数据”“公开指标”和“个人研判”分开呈现。你可以引用信息，也可以保留怀疑。</p></div>
          <div className="method-cards"><div><span>01</span><h3>目录记录</h3><p>完整保留用户提供的《期刊目录.pdf》193 条记录和原始层级，不把学校目录改写成官方索引。</p></div><div><span>02</span><h3>开放元数据</h3><p>预留 Crossref、OpenAlex、DOAJ 和 Unpaywall 的核验入口。开放指标带来源与时间，不冒充 JCR 或 CiteScore。</p></div><div><span>03</span><h3>投稿现实</h3><p>费用和审稿周期只显示已核验内容。没有可靠证据时标记为待核验，不制造录用率和“保证发表”。</p></div></div>
        </section>

        <section className="source-section" id="sources">
          <div className="source-heading"><div><span className="section-kicker">SOURCE LEDGER</span><h2>来源清单</h2></div><button className="ghost-button" onClick={() => setShowSources((value) => !value)}>{showSources ? '收起说明' : '展开说明'} <span>↗</span></button></div>
          {showSources && <div className="source-ledger"><p><strong>目录来源</strong> 用户提供的《期刊目录.pdf》，提取出中文 19 条、英文 174 条。目录中存在重复项和若干刊名拼写疑点，网站保留原文并在对应记录中提示。</p><p><strong>开放数据</strong> Crossref 元数据、OpenAlex 开放指标、DOAJ 开放获取信息和 Unpaywall OA 状态分别有不同许可与时间口径。它们可以帮助核验基础信息，但不能替代 Clarivate SSCI/JCR 或南京大学 CSSCI 的当年度官方目录。</p><p><strong>使用提醒</strong> 费用、审稿周期、录用概率和投稿经验会变化。投稿前请回到期刊官网和官方投稿系统确认，本网站不构成投稿承诺或学术评价结论。</p></div>}
        </section>
      </main>

      {compareJournals.length > 0 && <CompareTray journals={compareJournals} onRemove={(id) => setCompareIds((ids) => ids.filter((item) => item !== id))} onClear={() => setCompareIds([])} />}
      <footer className="site-footer"><div className="footer-brand">经纬刊库 <span>·</span> 公开期刊信息工具</div><div>静态公开版 · {journals.length} 条记录 · 无需登录</div><div>数据会变，证据要留</div></footer>
    </div>
  )
}

function JournalCard({ journal, selected, compared, onOpen, onCompare }: { journal: Journal; selected: boolean; compared: boolean; onOpen: () => void; onCompare: () => void }) {
  return <article className={`journal-card ${selected ? 'active' : ''}`} onClick={onOpen}>
    <div className="card-topline"><span className={`tier-label ${journal.directoryTier === 'Top Tier' ? 'red' : ''}`}>{journal.directoryTier}</span><span className="data-chip">{journal.dataStatus}</span></div>
    <div className="card-main"><div className="card-monogram">{journal.language === '中文' ? journal.name.slice(0, 2) : journal.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join('').slice(0, 2)}</div><div className="card-title"><h3>{journal.name}</h3><p>{journal.coverageLabel}</p></div><button className={`compare-button ${compared ? 'on' : ''}`} onClick={(event) => { event.stopPropagation(); onCompare() }} aria-label={compared ? '移除对比' : '加入对比'}>{compared ? '✓' : '+'}</button></div>
    <div className="card-meta"><span>{journal.publisher}</span><span>{journal.country}</span></div>
    <div className="card-footer"><span className="mini-status"><i className="status-dot" />费用 {journal.feeStatus.includes('未完成') || journal.feeStatus.includes('尚未') ? '待核验' : '有记录'}</span><span className="open-detail">查看档案 <b>→</b></span></div>
  </article>
}

function DetailPanel({ journal, compared, onCompare }: { journal: Journal; compared: boolean; onCompare: () => void }) {
  return <div className="detail-card">
    <div className="detail-cover"><div className="detail-watermark">刊</div><div className="detail-tier">{journal.directoryTier}</div><h2>{journal.name}</h2><p>{journal.coverageLabel}</p><div className="detail-actions"><button className="primary-action" onClick={onCompare}>{compared ? '已加入对比' : '加入对比'}</button>{journal.officialUrl && <a className="secondary-action" href={journal.officialUrl} target="_blank" rel="noreferrer">官方入口 ↗</a>}</div></div>
    <div className="detail-body"><div className="detail-section"><div className="detail-label">基础档案</div><dl><dt>出版方</dt><dd>{journal.publisher}</dd><dt>地区</dt><dd>{journal.country}</dd><dt>ISSN</dt><dd>{journal.issn ?? '待核验'}{journal.eissn ? ` · E-ISSN ${journal.eissn}` : ''}</dd><dt>数据状态</dt><dd><span className="inline-badge">{journal.dataStatus}</span></dd></dl></div><div className="detail-section emphasis"><div className="detail-label">投稿现实</div><div className="reality-row"><span>费用</span><strong>{journal.feeStatus}</strong></div><div className="reality-row"><span>审稿周期</span><strong>{journal.reviewCycle}</strong></div></div><div className="detail-section"><div className="detail-label">我的研判</div><p className="assessment-text">{journal.assessment}</p></div><div className="detail-section"><div className="detail-label">公开反馈</div><p className="feedback-text">{journal.feedback}</p></div><div className="detail-section evidence-section"><div className="detail-label">核验入口</div>{journal.evidence.map((item) => <a key={item.label} href={item.url} target={item.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="evidence-link"><span>{item.label}</span><small>{item.note}</small><b>↗</b></a>)}</div></div>
  </div>
}

function CompareTray({ journals: selected, onRemove, onClear }: { journals: Journal[]; onRemove: (id: string) => void; onClear: () => void }) {
  return <div className="compare-tray"><div className="compare-title"><span className="compare-icon">≋</span><div><strong>并排比较</strong><small>最多 3 本</small></div></div><div className="compare-items">{selected.map((journal) => <div className="compare-item" key={journal.id}><span>{journal.name}</span><button onClick={() => onRemove(journal.id)} aria-label={`移除${journal.name}`}>×</button></div>)}</div><button className="clear-compare" onClick={onClear}>清空</button></div>
}

createRoot(document.getElementById('root')!).render(<App />)
