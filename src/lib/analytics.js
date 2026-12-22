import { GAMES } from '../data/games.js'

export function getDashboardMetrics(results, starts) {
  const totalPoints = results.reduce((sum, result) => sum + result.score, 0)
  const averageScore = results.length
    ? Math.round(totalPoints / results.length)
    : 0
  const completedGameIds = new Set(results.map((result) => result.gameId))
  const gamePerformance = GAMES.map((game) => {
    const gameResults = results.filter((result) => result.gameId === game.id)
    return {
      gameId: game.id,
      gameTitle: game.title,
      attempts: gameResults.length,
      bestScore: gameResults.length
        ? Math.max(...gameResults.map((result) => result.score))
        : 0,
    }
  })
  const achievements = [
    {
      id: 'first-game',
      title: 'First Game Completed',
      description: 'Finish your first marketing challenge.',
      earned: results.length >= 1,
    },
    {
      id: 'beginner',
      title: 'Marketing Beginner',
      description: 'Complete at least three marketing challenges.',
      earned: results.length >= 3,
    },
    {
      id: 'brand-expert',
      title: 'Brand Expert',
      description: 'Score 80 or higher in Brand Builder.',
      earned: gamePerformance.some(
        (game) => game.gameId === 'brand-builder' && game.bestScore >= 80,
      ),
    },
    {
      id: 'campaign-strategist',
      title: 'Campaign Strategist',
      description: 'Score 80 or higher in Ad Campaign Sprint.',
      earned: gamePerformance.some(
        (game) =>
          game.gameId === 'ad-campaign-sprint' && game.bestScore >= 80,
      ),
    },
    {
      id: 'social-expert',
      title: 'Social Media Expert',
      description: 'Score 80 or higher in Social Buzz.',
      earned: gamePerformance.some(
        (game) => game.gameId === 'social-buzz' && game.bestScore >= 80,
      ),
    },
    {
      id: 'champion',
      title: 'Marketing Champion',
      description: 'Earn at least 80 in every game.',
      earned:
        completedGameIds.size === GAMES.length &&
        gamePerformance.every((game) => game.bestScore >= 80),
    },
  ]

  return {
    totalGamesStarted: starts.length,
    totalGamesPlayed: results.length,
    totalPoints,
    averageScore,
    completedChallenges: results.length,
    learningProgress: Math.round(
      (completedGameIds.size / GAMES.length) * 100,
    ),
    gamePerformance,
    achievements,
    recentActivity: results.slice(0, 5),
  }
}

export function getRecentScoreTrend(results) {
  return [...results]
    .sort((left, right) => left.completedAt.localeCompare(right.completedAt))
    .slice(-7)
    .map((result) => ({
      gameTitle: result.gameTitle,
      score: result.score,
      completedAt: result.completedAt,
    }))
}
