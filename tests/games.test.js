import assert from 'node:assert/strict'
import test from 'node:test'
import {
  GAMES,
  getScoreFeedback,
  scoreGame,
  scoreQuestion,
} from '../src/data/games.js'

test('all three playable games have complete question sets', () => {
  assert.deepEqual(
    GAMES.map((game) => game.id),
    ['brand-builder', 'ad-campaign-sprint', 'social-buzz'],
  )

  for (const game of GAMES) {
    assert.ok(game.questions.length >= 5)
    assert.ok(game.brief)
    assert.ok(game.instructions)
    assert.ok(game.questions.every((question) => question.id && question.prompt))
  }
})

test('a strategically aligned complete round scores 100', () => {
  const game = GAMES.find((item) => item.id === 'brand-builder')
  const answers = Object.fromEntries(
    game.questions.map((question) => [
      question.id,
      question.type === 'text' ? 'Common Ground' : question.options[0].id,
    ]),
  )

  assert.equal(scoreGame(game, answers).score, 100)
})

test('Social Buzz supports multi-select decisions and scores relevant selections', () => {
  const game = GAMES.find((item) => item.id === 'social-buzz')
  const answers = Object.fromEntries(
    game.questions.map((question) => {
      if (question.type === 'multi') {
        return [
          question.id,
          question.options
            .filter((option) => option.score === 100)
            .slice(0, question.minSelections)
            .map((option) => option.id),
        ]
      }
      return [question.id, question.options[0].id]
    }),
  )

  assert.equal(scoreGame(game, answers).score, 100)
  const hashtagQuestion = game.questions.find((question) => question.id === 'hashtags')
  assert.equal(scoreQuestion(hashtagQuestion, ['local']), 0)
  assert.equal(scoreQuestion(hashtagQuestion, ['local', 'product']), 100)
  assert.ok(scoreQuestion(hashtagQuestion, ['local', 'product', 'random']) < 100)
})

test('campaign budget scoring requires an exact total and rewards the suggested mix', () => {
  const question = GAMES
    .find((game) => game.id === 'ad-campaign-sprint')
    .questions.find((item) => item.type === 'budget')

  assert.equal(
    scoreQuestion(question, { social: 3500, creators: 3000, search: 2000, email: 1500 }),
    100,
  )
  assert.equal(
    scoreQuestion(question, { social: 5000, creators: 3000, search: 2000, email: 1500 }),
    0,
  )
  assert.equal(
    scoreQuestion(question, { social: 3500, creators: 3000, search: 2000, email: 1000 }),
    0,
  )
})

test('answers outside the available choices cannot earn points', () => {
  const question = GAMES[0].questions[0]
  assert.equal(scoreQuestion(question, 'not-a-choice'), 0)
})

test('score feedback respects the selected challenge difficulty', () => {
  assert.match(getScoreFeedback(82, 'beginner'), /Excellent/)
  assert.match(getScoreFeedback(82, 'advanced'), /Good progress/)
  assert.match(getScoreFeedback(40, 'intermediate'), /Every round is practice/)
})
