import assert from 'node:assert/strict'
import test from 'node:test'
import { getDashboardMetrics, getRecentScoreTrend } from '../src/lib/analytics.js'

const results = [
  {
    id: 'one',
    gameId: 'brand-builder',
    gameTitle: 'Brand Builder',
    score: 85,
    completedAt: '2026-12-10T10:00:00.000Z',
  },
  {
    id: 'two',
    gameId: 'ad-campaign-sprint',
    gameTitle: 'Ad Campaign Sprint',
    score: 70,
    completedAt: '2026-12-12T10:00:00.000Z',
  },
]

test('dashboard metrics derive from saved results and starts', () => {
  const metrics = getDashboardMetrics(results, [
    { gameId: 'brand-builder', startedAt: '2026-12-09T10:00:00.000Z' },
    { gameId: 'brand-builder', startedAt: '2026-12-10T10:00:00.000Z' },
    { gameId: 'ad-campaign-sprint', startedAt: '2026-12-11T10:00:00.000Z' },
  ])

  assert.equal(metrics.totalGamesStarted, 3)
  assert.equal(metrics.totalGamesPlayed, 2)
  assert.equal(metrics.totalPoints, 155)
  assert.equal(metrics.averageScore, 78)
  assert.equal(metrics.learningProgress, 67)
  assert.equal(metrics.gamePerformance[0].bestScore, 85)
  assert.equal(metrics.achievements.find((item) => item.id === 'brand-expert').earned, true)
  assert.equal(metrics.achievements.find((item) => item.id === 'champion').earned, false)
})

test('score trend uses saved results ordered by completion time', () => {
  const trend = getRecentScoreTrend([results[1], results[0]])
  assert.deepEqual(trend.map((item) => item.score), [85, 70])
})

test('empty progress does not invent activity or achievements', () => {
  const metrics = getDashboardMetrics([], [])
  assert.equal(metrics.totalPoints, 0)
  assert.equal(metrics.learningProgress, 0)
  assert.equal(metrics.recentActivity.length, 0)
  assert.equal(metrics.achievements.filter((item) => item.earned).length, 0)
})
