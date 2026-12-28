import directoryRecords from './pdf-journals.json'

export type Language = '中文' | '英文'
export type JournalKind = 'economics' | 'adjacent'

export type Journal = {
  id: string
  name: string
  aliases: string[]
  language: Language
  kind: JournalKind
  directoryTier: string
  coverageLabel: string
  cssciStatus: '候选' | '目录扩展' | '不适用'
  ssciStatus: '候选' | '目录扩展' | '不适用'
  publisher: string
  country: string
  issn?: string
  eissn?: string
  officialUrl?: string
  feeStatus: string
  reviewCycle: string
  assessment: string
  feedback: string
  evidence: Array<{ label: string; url: string; note: string }>
  dataStatus: '目录记录' | '重点核验' | 'CSSCI候选'
  tags: string[]
}

type DirectoryRecord = {
  name: string
  language: Language
  directoryTier: string
  source: string
}

const cssciCandidates = [
  '经济研究', '世界经济', '经济学', '经济学季刊', '经济学动态', '数量经济技术经济研究',
  '中国工业经济', '财贸经济', '金融研究', '国际金融研究', '财经研究', '产业经济研究',
  '经济管理', '南开经济研究', '当代经济科学', '当代财经', '财经问题研究', '宏观经济研究',
  '改革', '经济体制改革', '经济评论', '农业经济问题', '中国农村经济', '中国农村观察',
  '中国人口科学', '统计研究', '国际贸易问题', '世界经济研究', '亚太经济', '上海经济研究',
  '现代经济探讨', '现代财经', '中南财经政法大学学报', '财经科学', '山西财经大学学报',
  '广东财经大学学报', '经济经纬', '经济问题探索', '商业经济与管理', '管理世界', '南开管理评论',
]

const curated: Record<string, Partial<Journal>> = {
  '经济研究': {
    publisher: '中国社会科学院经济研究所', country: '中国', issn: '0577-9154',
    officialUrl: 'http://www.cesgw.cn/', feeStatus: '投稿费与审稿费需以官方投稿系统当次提示为准',
    reviewCycle: '未找到可统一复核的公开承诺周期，建议按季度规划投稿窗口',
    assessment: '中文经济学研究的高门槛综合刊物。更适合理论贡献、机制识别和政策含义都完整的研究，选题重要性通常需要在摘要和引言中被快速看懂。',
    feedback: '公开正向信号通常集中在学术影响力和议题引领性。这里不复制未经授权的投稿评论，建议以官方栏目、已发表文章和作者亲历信息交叉判断。',
    dataStatus: '重点核验', tags: ['综合经济学', '中文核心'],
  },
  '世界经济': {
    publisher: '中国社会科学院世界经济与政治研究所', country: '中国', issn: '1002-9621',
    officialUrl: 'http://www.cwejournal.cn/', feeStatus: '未完成当期费用核验，投稿前查看官方系统',
    reviewCycle: '官方未提供稳定统一的审稿承诺周期',
    assessment: '国际经济、开放宏观与全球治理议题的中文高影响力入口。研究若能把中国问题与国际文献对话清楚，匹配度通常更高。',
    feedback: '公开正向信号集中在国际视野、政策相关性和文献对话质量。', dataStatus: '重点核验', tags: ['国际经济', '开放宏观'],
  },
  '金融研究': {
    publisher: '中国金融学会', country: '中国', issn: '1002-7246',
    officialUrl: 'https://www.cfr.org.cn/', feeStatus: '未完成当期费用核验，投稿前查看官方系统',
    reviewCycle: '未发现可作为统一标准的公开周期数据',
    assessment: '金融学与宏观金融政策研究的重要中文刊物。实证设计之外，制度背景、政策含义与数据可复核性都需要交代得很扎实。',
    feedback: '公开正向信号集中在政策价值、金融制度细节和实证可信度。', dataStatus: '重点核验', tags: ['金融学', '政策研究'],
  },
  '中国工业经济': {
    publisher: '中国社会科学院工业经济研究所', country: '中国', issn: '1006-480X',
    officialUrl: 'http://ciejournal.ajcass.org/', feeStatus: '未完成当期费用核验，投稿前查看官方系统',
    reviewCycle: '未发现稳定公开承诺周期',
    assessment: '产业组织、企业战略和中国经济转型研究的高影响力中文平台。适合问题导向清楚、数据与制度背景结合紧密的论文。',
    feedback: '公开正向信号集中在现实问题解释力、机制清晰度和政策含义。', dataStatus: '重点核验', tags: ['产业经济', '企业研究'],
  },
  'American Economic Review': {
    publisher: 'American Economic Association', country: 'United States', issn: '0002-8282', eissn: '1944-7981',
    officialUrl: 'https://www.aeaweb.org/journals/aer', feeStatus: '费用需以 AEA 投稿系统当次页面为准',
    reviewCycle: '期刊未提供可用于所有稿件的统一保证周期',
    assessment: '综合经济学顶级期刊。适合能够改变既有讨论、识别策略非常有说服力且结果具有广泛外推价值的研究，投稿准备成本很高。',
    feedback: '公开正向信号集中在问题重要性、识别可信度和对经济学共同问题的贡献。', dataStatus: '重点核验', tags: ['综合经济学', 'Top Tier'],
  },
  'Econometrica': {
    publisher: 'The Econometric Society', country: 'International', issn: '0012-9682', eissn: '1468-0262',
    officialUrl: 'https://www.econometricsociety.org/publications/econometrica', feeStatus: '费用需以官方投稿系统当次页面为准',
    reviewCycle: '未提供可统一适用的公开承诺周期',
    assessment: '计量经济学、理论经济学与方法创新的顶级期刊。方法贡献必须本身足够一般化，应用部分也要让非狭窄子领域读者理解其价值。',
    feedback: '公开正向信号集中在方法原创性、证明完整性和可复用性。', dataStatus: '重点核验', tags: ['计量经济', '理论经济', 'Top Tier'],
  },
  'Quarterly Journal of Economics': {
    publisher: 'Oxford University Press', country: 'United Kingdom', issn: '0033-5533', eissn: '1531-4650',
    officialUrl: 'https://academic.oup.com/qje', feeStatus: '费用需以 Oxford Academic 投稿系统当次页面为准',
    reviewCycle: '未找到适用于全部稿件的统一公开周期',
    assessment: '综合经济学顶级期刊。研究问题需要具有广泛的经济学意义，理论、数据和政策解释之间的衔接尤其重要。',
    feedback: '公开正向信号集中在问题新颖性、结果清晰度和对领域长期讨论的影响。', dataStatus: '重点核验', tags: ['综合经济学', 'Top Tier'],
  },
  'Journal of Political Economy': {
    publisher: 'University of Chicago Press', country: 'United States', issn: '0022-3808', eissn: '1537-534X',
    officialUrl: 'https://www.journals.uchicago.edu/journals/jpe', feeStatus: '费用需以官方投稿系统当次页面为准',
    reviewCycle: '未发现稳定公开承诺周期',
    assessment: '重视能够解释核心经济现象的综合性研究。实证论文需要在因果识别、机制解释和经济学含义之间形成闭环。',
    feedback: '公开正向信号集中在经济学问题的普遍性和证据链完整度。', dataStatus: '重点核验', tags: ['综合经济学', 'Top Tier'],
  },
  'Review of Economic Studies': {
    publisher: 'Oxford University Press', country: 'United Kingdom', issn: '0034-6527', eissn: '1467-937X',
    officialUrl: 'https://academic.oup.com/restud', feeStatus: '费用需以 Oxford Academic 投稿系统当次页面为准',
    reviewCycle: '未找到稳定公开承诺周期',
    assessment: '综合经济学顶级期刊，理论与实证均重视创新性。选题不一定要覆盖所有领域，但贡献需要对经济学读者足够清楚。',
    feedback: '公开正向信号集中在识别或理论设计的简洁力量、结论的可传播性和学术增量。', dataStatus: '重点核验', tags: ['综合经济学', 'Top Tier'],
  },
  'Journal of Econometrics': {
    publisher: 'Elsevier', country: 'Netherlands', issn: '0304-4076', eissn: '1872-6895',
    officialUrl: 'https://www.sciencedirect.com/journal/journal-of-econometrics', feeStatus: '订阅模式与开放获取费用需以 Elsevier 当期页面为准',
    reviewCycle: '公开页面的时间指标会变化，不作为个案承诺',
    assessment: '计量方法和计量理论的重要期刊。方法必须给出清晰的适用条件、有限样本或渐近性质，以及对实际研究的可用价值。',
    feedback: '公开正向信号集中在方法严谨度、可复用性和对实证研究的帮助。', dataStatus: '重点核验', tags: ['计量经济'],
  },
  'Journal of Public Economics': {
    publisher: 'Elsevier', country: 'Netherlands', issn: '0047-2727', eissn: '1879-6715',
    officialUrl: 'https://www.sciencedirect.com/journal/journal-of-public-economics', feeStatus: '订阅模式与开放获取费用需以 Elsevier 当期页面为准',
    reviewCycle: '公开时间指标会变化，不作为个案承诺',
    assessment: '公共经济学经典期刊。公共政策问题需要被转化为可识别的经济学问题，制度细节和福利含义通常决定论文的说服力。',
    feedback: '公开正向信号集中在政策相关性、识别可信度和福利解释。', dataStatus: '重点核验', tags: ['公共经济'],
  },
  'Journal of International Economics': {
    publisher: 'Elsevier', country: 'Netherlands', issn: '0022-1996', eissn: '1873-6527',
    officialUrl: 'https://www.sciencedirect.com/journal/journal-of-international-economics', feeStatus: '订阅模式与开放获取费用需以 Elsevier 当期页面为准',
    reviewCycle: '公开时间指标会变化，不作为个案承诺',
    assessment: '国际贸易与国际宏观研究的重要期刊。中国或单一国家案例需要与国际机制、比较事实或理论模型建立明确连接。',
    feedback: '公开正向信号集中在国际比较价值、机制识别和文献贡献。', dataStatus: '重点核验', tags: ['国际经济'],
  },
}

const normalize = (value: string) => value.toLowerCase().replace(/[：:，,。\.\-–—&]/g, '').replace(/\s+/g, '')
const idFor = (name: string) => normalize(name).replace(/[^\p{L}\p{N}]+/gu, '-').slice(0, 80)

const defaultAssessment = (record: DirectoryRecord) => {
  if (record.language === '中文') {
    return `该刊被用户提供的中文期刊目录列为 ${record.directoryTier}。这里的分级只用于描述目录来源，不能替代当年度 CSSCI 或其他索引的官方核验。投稿前应优先检查近期已发表文章、栏目方向和官方投稿要求。`
  }
  if (record.directoryTier === 'Top Tier' || record.directoryTier === 'A1') {
    return `该刊被用户提供的英文期刊目录列为 ${record.directoryTier}。从研究策略看，更适合贡献边界清晰、识别或理论质量很高、并且能被更广泛经济学读者理解的研究。目录分级不等于当前 SSCI 状态，需以官方数据库核验。`
  }
  return `该刊被用户提供的英文期刊目录列为 ${record.directoryTier}。它可以作为研究方向匹配和文献追踪的入口，但目录分级不等于当前 SSCI 状态，也不等于每篇稿件的接受概率。`
}

const defaultEvidence = (record: DirectoryRecord) => [
  { label: '用户提供的期刊目录', url: '#sources', note: `${record.source}，仅作为目录分级来源。` },
  { label: 'Crossref 检索入口', url: `https://search.crossref.org/?q=${encodeURIComponent(record.name)}`, note: '用于核对 DOI、出版社和期刊元数据，结果需要人工确认。' },
  { label: 'OpenAlex 检索入口', url: `https://openalex.org/works?page=1&filter=title.search:${encodeURIComponent(record.name)}`, note: '用于补充开放指标，不能据此判定 SSCI 或 CSSCI。' },
]

const directoryJournals: Journal[] = (directoryRecords as DirectoryRecord[]).map((record) => {
  const extra = curated[record.name] ?? {}
  const isChinese = record.language === '中文'
  const cssci = isChinese && cssciCandidates.includes(record.name)
  const normalizedName = normalize(record.name)
  return {
    id: idFor(record.name), name: record.name, aliases: [], language: record.language,
    kind: isChinese && !cssci ? 'adjacent' : 'economics', directoryTier: record.directoryTier,
    coverageLabel: isChinese ? (cssci ? 'CSSCI候选 · 年度待核验' : '中文目录扩展') : 'SSCI候选 · 官方待核验',
    cssciStatus: isChinese ? (cssci ? '候选' : '目录扩展') : '不适用',
    ssciStatus: isChinese ? '不适用' : '候选', publisher: extra.publisher ?? '待从官方页面核验',
    country: extra.country ?? (isChinese ? '中国' : '待核验'), issn: extra.issn, eissn: extra.eissn,
    officialUrl: extra.officialUrl, feeStatus: extra.feeStatus ?? '尚未完成逐刊费用核验，请以官方投稿系统当次页面为准',
    reviewCycle: extra.reviewCycle ?? '尚未找到可作为统一标准的公开周期，网站不承诺录用或审稿时长',
    assessment: extra.assessment ?? defaultAssessment(record),
    feedback: extra.feedback ?? '暂无可公开复核的逐刊高赞评论数据。网站不复制第三方评论，当前以来源、投稿规则和公开学术信号为主。',
    evidence: extra.evidence ?? defaultEvidence(record),
    dataStatus: extra.dataStatus ?? (cssci ? 'CSSCI候选' : '目录记录'),
    tags: extra.tags ?? [isChinese ? '中文期刊' : '英文期刊', record.directoryTier],
  }
})

const extraCssci = cssciCandidates.filter((name) => !directoryJournals.some((journal) => normalize(journal.name) === normalize(name))).map((name): Journal => ({
  id: idFor(name), name, aliases: [], language: '中文', kind: 'economics', directoryTier: 'CSSCI候选',
  coverageLabel: 'CSSCI候选 · 年度待核验', cssciStatus: '候选', ssciStatus: '不适用', publisher: '待核验', country: '中国',
  feeStatus: '尚未完成逐刊费用核验，请以官方投稿系统当次页面为准', reviewCycle: '尚未找到可作为统一标准的公开周期，网站不承诺录用或审稿时长',
  assessment: '该条目来自中文经济学期刊候选清单。CSSCI 目录具有明确年度版本，网站将状态标为候选并要求回到南京大学 CSSCI 官方页面核验。',
  feedback: '暂无可公开复核的逐刊高赞评论数据。', evidence: [
    { label: 'CSSCI 官方入口', url: 'http://cssci.nju.edu.cn', note: '核对具体年度目录和收录状态。' },
    { label: 'Crossref 检索入口', url: `https://search.crossref.org/?q=${encodeURIComponent(name)}`, note: '中文刊物可能没有完整 DOI 记录。' },
  ], dataStatus: 'CSSCI候选', tags: ['中文经济学', 'CSSCI候选'],
}))

export const journals: Journal[] = [...directoryJournals, ...extraCssci]
export const sourceSnapshot = '2026-12-28'
export const sourceSummary = {
  directory: 193,
  cssciCandidates: cssciCandidates.length,
  curated: Object.keys(curated).length,
}

export function findJournalById(id: string) {
  return journals.find((journal) => journal.id === id)
}
