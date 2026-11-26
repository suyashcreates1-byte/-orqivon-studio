import { useState, useMemo } from 'react'
import {
  DASHBOARD_TIMEFRAMES,
  RECURRING_THEMES,
  PRIORITY_RECOMMENDATIONS,
  RECENT_FEEDBACK,
} from '../synoraData'

const SENTIMENT_FILTERS = ['all', 'positive', 'neutral', 'negative']

export default function DashboardPreview({ styles }) {
  const [timeframe, setTimeframe] = useState('30d')
  const [view, setView] = useState('overview') // overview | themes | priorities
  const [searchQuery, setSearchQuery] = useState('')
  const [sentimentFilter, setSentimentFilter] = useState('all')
  const [themeFilter, setThemeFilter] = useState('all')

  const tf = DASHBOARD_TIMEFRAMES[timeframe]

  const themeNames = useMemo(() => RECURRING_THEMES.map((t) => t.name), [])

  const filteredFeedback = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return RECENT_FEEDBACK.filter((item) => {
      if (sentimentFilter !== 'all' && item.sentiment !== sentimentFilter) return false
      if (themeFilter !== 'all' && item.theme !== themeFilter) return false
      if (q) {
        const hay = `${item.excerpt} ${item.theme} ${item.source}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [searchQuery, sentimentFilter, themeFilter])

  const hasActiveFilters =
    searchQuery.trim() !== '' || sentimentFilter !== 'all' || themeFilter !== 'all'

  const resetFilters = () => {
    setSearchQuery('')
    setSentimentFilter('all')
    setThemeFilter('all')
  }

  return (
    <div className={styles.dashboardShell} role="region" aria-label="SYNORA Interactive Product Dashboard Preview">
      {/* Top workspace bar */}
      <div className={styles.dashTopBar}>
        <div className={styles.dashTitleGroup}>
          <span className={styles.dashDot} aria-hidden="true" />
          <span className={styles.dashWorkspaceName}>SYNORA Intelligence Workspace</span>
          <span className={styles.demoBadge}>Demonstration Data</span>
        </div>

        <div className={styles.dashControls}>
          <div className={styles.segmented} role="tablist" aria-label="Dashboard view">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'themes', label: 'Themes' },
              { id: 'priorities', label: 'Priorities' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={view === tab.id}
                className={`${styles.segBtn} ${view === tab.id ? styles.segBtnActive : ''}`}
                onClick={() => setView(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={styles.segmented} role="group" aria-label="Timeframe">
            {Object.keys(DASHBOARD_TIMEFRAMES).map((key) => (
              <button
                key={key}
                type="button"
                className={`${styles.segBtn} ${timeframe === key ? styles.segBtnActive : ''}`}
                onClick={() => setTimeframe(key)}
                aria-pressed={timeframe === key}
              >
                {key}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Total Feedback Received</span>
          <div className={styles.kpiValueRow}>
            <strong className={styles.kpiValue}>{tf.totalFeedback}</strong>
            <span className={styles.kpiDelta}>{tf.delta}</span>
          </div>
          <span className={styles.kpiSub}>{tf.label} · Sample dataset</span>
        </div>

        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Positive Sentiment</span>
          <div className={styles.kpiValueRow}>
            <strong className={styles.kpiValue}>{tf.positivePct}%</strong>
            <span className={styles.kpiSubInline}>Neutral {tf.neutralPct}% · Neg {tf.negativePct}%</span>
          </div>
          <div className={styles.sentimentBar} aria-label={`Sentiment: ${tf.positivePct}% positive, ${tf.neutralPct}% neutral, ${tf.negativePct}% negative`}>
            <span className={styles.sentPos} style={{ width: `${tf.positivePct}%` }} />
            <span className={styles.sentNeu} style={{ width: `${tf.neutralPct}%` }} />
            <span className={styles.sentNeg} style={{ width: `${tf.negativePct}%` }} />
          </div>
        </div>

        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Recurring Themes</span>
          <div className={styles.kpiValueRow}>
            <strong className={styles.kpiValue}>{tf.activeThemes}</strong>
            <span className={styles.kpiSubInline}>4 high-signal clusters</span>
          </div>
          <span className={styles.kpiSub}>Auto-grouped (conceptual)</span>
        </div>

        <div className={styles.kpiCard}>
          <span className={styles.kpiLabel}>Top Priority Score</span>
          <div className={styles.kpiValueRow}>
            <strong className={styles.kpiValue}>{tf.topPriorityScore}</strong>
            <span className={styles.kpiSubInline}>/ 100 impact index</span>
          </div>
          <span className={styles.kpiSub}>Bulk Export &amp; Reporting</span>
        </div>
      </div>

      {/* ── VIEW 1: OVERVIEW ──────────────────────────────────────────── */}
      {view === 'overview' && (
        <div className={styles.dashMainGrid} role="tabpanel" aria-label="Overview">
          {/* Left: Trend Chart + Recurring Themes */}
          <div className={styles.dashPanel}>
            <div className={styles.dashPanelHead}>
              <h4>Feedback Volume &amp; Theme Velocity</h4>
              <span>{tf.label}</span>
            </div>

            <div className={styles.barChart} role="img" aria-label={`Feedback trend bars for ${tf.label}`}>
              {tf.trendBars.map((val, i) => (
                <div key={tf.trendLabels[i]} className={styles.barCol}>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ height: `${val}%` }} />
                  </div>
                  <span className={styles.barLabel}>{tf.trendLabels[i]}</span>
                </div>
              ))}
            </div>

            <div className={styles.subPanelHead}>
              <h5>Emerging Concerns &amp; Top Themes</h5>
            </div>
            <ul className={styles.themeList}>
              {RECURRING_THEMES.map((t) => (
                <li key={t.id} className={styles.themeRow}>
                  <div>
                    <span className={styles.themeName}>{t.label}</span>
                    <span className={styles.themeMeta}>{t.mentions} mentions · {t.change}</span>
                  </div>
                  <span className={`${styles.pill} ${styles[`pill_${t.sentiment}`]}`}>
                    {t.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Priority Summary + Recent Activity */}
          <div className={styles.dashColStack}>
            <div className={styles.dashPanel}>
              <div className={styles.dashPanelHead}>
                <h4>Priority Recommendations</h4>
                <span>Impact-ranked</span>
              </div>
              <ul className={styles.priorityList}>
                {PRIORITY_RECOMMENDATIONS.map((p) => (
                  <li key={p.id} className={styles.priorityRow}>
                    <div className={styles.priorityScore}>{p.score}</div>
                    <div className={styles.priorityBody}>
                      <span className={styles.priorityTitle}>{p.title}</span>
                      <span className={styles.priorityMeta}>
                        {p.theme} · Impact: {p.impact} · Urgency: {p.urgency}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.dashPanel}>
              <div className={styles.dashPanelHead}>
                <h4>Recent Feedback Activity</h4>
                <span>Sample stream</span>
              </div>
              <ul className={styles.feedList}>
                {RECENT_FEEDBACK.slice(0, 3).map((f) => (
                  <li key={f.id} className={styles.feedRow}>
                    <div className={styles.feedMeta}>
                      <span className={styles.feedSource}>{f.source} · {f.theme}</span>
                      <span className={styles.feedTime}>{f.time}</span>
                    </div>
                    <p className={styles.feedExcerpt}>&ldquo;{f.excerpt}&rdquo;</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ── VIEW 2: THEMES & SEARCHABLE FEEDBACK ──────────────────────── */}
      {view === 'themes' && (
        <div className={styles.dashPanel} role="tabpanel" aria-label="Themes and Feedback">
          <div className={styles.dashPanelHead}>
            <h4>Theme Distribution &amp; Searchable Feedback</h4>
            <span>Showing {filteredFeedback.length} of {RECENT_FEEDBACK.length} sample items</span>
          </div>

          {/* Theme quick-select distribution */}
          <div className={styles.themeFilterStrip} role="group" aria-label="Filter by theme">
            <button
              type="button"
              className={`${styles.themeChip} ${themeFilter === 'all' ? styles.themeChipActive : ''}`}
              onClick={() => setThemeFilter('all')}
              aria-pressed={themeFilter === 'all'}
            >
              All Themes
            </button>
            {themeNames.map((name) => {
              const info = RECURRING_THEMES.find((t) => t.name === name)
              return (
                <button
                  key={name}
                  type="button"
                  className={`${styles.themeChip} ${themeFilter === name ? styles.themeChipActive : ''}`}
                  onClick={() => setThemeFilter(themeFilter === name ? 'all' : name)}
                  aria-pressed={themeFilter === name}
                >
                  <span>{name}</span>
                  <span className={styles.themeChipCount}>{info?.mentions}</span>
                </button>
              )
            })}
          </div>

          {/* Search & Sentiment Filter Bar */}
          <div className={styles.filterToolbar}>
            <div className={styles.searchWrap}>
              <label htmlFor="sy-feedback-search" className={styles.srOnly}>
                Search demonstration feedback
              </label>
              <input
                id="sy-feedback-search"
                type="search"
                className={styles.searchInput}
                placeholder="Search feedback by keyword, theme, or source..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className={styles.segmented} role="group" aria-label="Filter by sentiment">
              {SENTIMENT_FILTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`${styles.segBtn} ${sentimentFilter === s ? styles.segBtnActive : ''}`}
                  onClick={() => setSentimentFilter(s)}
                  aria-pressed={sentimentFilter === s}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button type="button" className={styles.resetBtn} onClick={resetFilters}>
                Clear filters
              </button>
            )}
          </div>

          {/* Filtered Feedback List or Empty State */}
          {filteredFeedback.length > 0 ? (
            <ul className={styles.feedList}>
              {filteredFeedback.map((f) => (
                <li key={f.id} className={styles.feedRow}>
                  <div className={styles.feedMeta}>
                    <span className={styles.feedSource}>{f.source} · {f.theme}</span>
                    <div className={styles.feedRightMeta}>
                      <span className={`${styles.pill} ${styles[`pill_${f.sentiment}`]}`}>
                        {f.sentiment}
                      </span>
                      <span className={styles.feedTime}>{f.time}</span>
                    </div>
                  </div>
                  <p className={styles.feedExcerpt}>&ldquo;{f.excerpt}&rdquo;</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.emptyState} role="status">
              <p>No sample feedback matches your current search or filters.</p>
              <button type="button" className={styles.resetBtn} onClick={resetFilters}>
                Reset filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── VIEW 3: PRIORITIES ────────────────────────────────────────── */}
      {view === 'priorities' && (
        <div className={styles.dashPanel} role="tabpanel" aria-label="Priorities">
          <div className={styles.dashPanelHead}>
            <h4>Roadmap Priority Recommendations</h4>
            <span>Ranked by volume, urgency &amp; sentiment weight</span>
          </div>
          <ul className={styles.priorityList}>
            {PRIORITY_RECOMMENDATIONS.map((p, idx) => (
              <li key={p.id} className={styles.priorityDetailCard}>
                <div className={styles.priorityTopRow}>
                  <div className={styles.priorityScore}>{p.score}</div>
                  <div className={styles.priorityBody}>
                    <span className={styles.priorityTitle}>
                      #{idx + 1} · {p.title}
                    </span>
                    <div className={styles.priorityBadges}>
                      <span className={styles.themeChip}>{p.theme}</span>
                      <span className={styles.pill_positive + ' ' + styles.pill}>Impact: {p.impact}</span>
                      <span className={styles.pill_neutral + ' ' + styles.pill}>Urgency: {p.urgency}</span>
                      <span className={styles.themeChip}>Effort: {p.effort}</span>
                    </div>
                  </div>
                </div>
                <p className={styles.priorityRationale}>{p.rationale}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
