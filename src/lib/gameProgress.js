const STORAGE_KEY = 'marketplay-game-results-v1'
const STARTS_KEY = 'marketplay-game-starts-v1'

function getStorageKey(userId) {
  return userId ? `${STORAGE_KEY}:${userId}` : STORAGE_KEY
}

function getStartsKey(userId) {
  return userId ? `${STARTS_KEY}:${userId}` : STARTS_KEY
}

export function loadGameResults(userId = null) {
  const serialized = window.localStorage.getItem(getStorageKey(userId))
  if (!serialized) return []

  const results = JSON.parse(serialized)
  if (
    !Array.isArray(results) ||
    !results.every(
      (result) =>
        result &&
        typeof result.gameId === 'string' &&
        typeof result.gameTitle === 'string' &&
        Number.isFinite(result.score) &&
        result.score >= 0 &&
        result.score <= 100 &&
        typeof result.completedAt === 'string',
    )
  ) {
    throw new Error('Saved game history has an invalid format.')
  }

  return results
}

export function loadGameStarts(userId = null) {
  const serialized = window.localStorage.getItem(getStartsKey(userId))
  if (!serialized) return []

  const starts = JSON.parse(serialized)
  if (
    !Array.isArray(starts) ||
    !starts.every(
      (start) =>
        start &&
        typeof start.gameId === 'string' &&
        typeof start.startedAt === 'string',
    )
  ) {
    throw new Error('Saved game start history has an invalid format.')
  }
  return starts
}

export function saveGameStart(userId, gameId) {
  const key = getStartsKey(userId)
  const starts = loadGameStarts(userId)
  const updatedStarts = [
    { gameId, startedAt: new Date().toISOString() },
    ...starts,
  ].slice(0, 100)
  window.localStorage.setItem(key, JSON.stringify(updatedStarts))
  return updatedStarts
}

export function saveGameResult(userId, result) {
  const storageKey = getStorageKey(userId)
  const results = loadGameResults(userId)
  const updatedResults = [result, ...results].slice(0, 100)
  window.localStorage.setItem(storageKey, JSON.stringify(updatedResults))
  return updatedResults
}
