export const CHART_PATH = (() => {
  let seed = 7
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  const pts: string[] = []
  for (let k = 0; k < 120; k++) {
    const wave = Math.sin(k / 5.2) * 0.34 + Math.sin(k / 11.7) * 0.28 + Math.sin(k / 2.1) * 0.14
    const y = 200 - (wave + Math.pow(rnd(), 2.6) * 0.62 + 0.5) * 150
    pts.push(`${Math.round((k / 119) * 1000)} ${Math.round(Math.max(12, Math.min(228, y)))}`)
  }
  return `M${pts.join(' L')}`
})()

export const SIDE_NAV_TOP = [
  ['grid', 'Dashboard', true],
  ['layers', 'Lifecycle', false],
  ['pie', 'Analytics', false],
  ['folder', 'Projects', false],
  ['users', 'Team', false]
] as const

export const SIDE_NAV_DOCS = [
  ['db', 'Data Library'],
  ['doc', 'Reports'],
  ['pen', 'Word Assistant'],
  ['more', 'More']
] as const

export const KPIS_HOME = [
  {
    title: 'Total Revenue',
    tag: '↗ +12.5%',
    value: '$1,250.00',
    line: 'Trading up this month',
    note: 'Visitors for the last 6 months',
    down: false
  },
  {
    title: 'New Customers',
    tag: '↘ −20%',
    value: '1,234',
    line: 'Down 20% this period',
    note: 'Acquisition needs attention',
    down: true
  },
  {
    title: 'Active Accounts',
    tag: '↗ +12.5%',
    value: '45,678',
    line: 'Strong user retention',
    note: 'Engagement exceed targets',
    down: false
  },
  {
    title: 'Growth Rate',
    tag: '↗ +4.5%',
    value: '4.5%',
    line: 'Steady performance increase',
    note: 'Meets growth projections',
    down: false
  }
] as const

export const CHART_X_AXIS = [
  '6 abr',
  '13 abr',
  '20 abr',
  '27 abr',
  '4 may',
  '11 may',
  '18 may',
  '25 may',
  '1 jun',
  '8 jun',
  '15 jun',
  '21 jun'
] as const
