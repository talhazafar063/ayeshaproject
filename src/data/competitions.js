function addDays(date, days) {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

const today = new Date()

export const COMPETITIONS = [
  {
    id: 'local-brand-sprint',
    title: 'Local Brand Sprint',
    status: 'Open demo',
    startDate: addDays(today, -2),
    endDate: addDays(today, 8),
    description: 'Build a clear positioning idea for a small neighborhood business.',
    entryRequirements: 'Open to all skill levels. Complete Brand Builder to practice the brief.',
    rules: [
      'Join to record your local participation status.',
      'Use the challenge feedback to refine your strategy.',
      'This demo event does not transmit scores or entries to other users.',
    ],
    sampleScores: [
      { name: 'Taylor Quinn', points: 92 },
      { name: 'Riley Park', points: 84 },
      { name: 'Jamie Patel', points: 77 },
    ],
  },
  {
    id: 'social-weekend-launch',
    title: 'Social Weekend Launch',
    status: 'Upcoming demo',
    startDate: addDays(today, 14),
    endDate: addDays(today, 28),
    description: 'Plan a social launch that turns local attention into a real-world visit.',
    entryRequirements: 'Open to all skill levels. No entry fee or special account is required.',
    rules: [
      'Save a place in this browser to track your participation.',
      'Complete Social Buzz when the practice event begins.',
      'Example rankings are illustrative and are not shared competition results.',
    ],
    sampleScores: [
      { name: 'Casey Brooks', points: 88 },
      { name: 'Drew Kim', points: 81 },
      { name: 'Morgan Ellis', points: 73 },
    ],
  },
]

export function formatCompetitionDates(competition) {
  const dateFormat = new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
  return `${dateFormat.format(competition.startDate)} – ${dateFormat.format(competition.endDate)}`
}
