export const DIFFICULTY_LEVELS = [
  { id: 'beginner', label: 'Beginner', description: 'Learn the fundamentals.' },
  { id: 'intermediate', label: 'Intermediate', description: 'Balance competing goals.' },
  { id: 'advanced', label: 'Advanced', description: 'Make sharper strategic trade-offs.' },
]

export const GAMES = [
  {
    id: 'brand-builder',
    title: 'Brand Builder',
    category: 'Brand strategy',
    level: '6 decisions · 5 minutes',
    description: 'Build a memorable local brand from the ground up.',
    iconName: 'sparkles',
    color: 'violet',
    brief: 'Create a neighborhood zero-waste café brand that feels welcoming and earns the trust of eco-conscious locals.',
    instructions: 'Name the business, then make choices that fit the brief. Each decision includes a short explanation so you can learn as you play.',
    questions: [
      {
        id: 'industry',
        type: 'choice',
        prompt: 'What kind of business are you building?',
        hint: 'Start with the business in the client brief.',
        options: [
          { id: 'cafe', label: 'Neighborhood café', detail: 'A welcoming place for coffee and low-waste living.', score: 100, feedback: 'A café is a direct fit for the brief.' },
          { id: 'nonprofit', label: 'Environmental nonprofit', detail: 'A mission-led organization supporting local change.', score: 68, feedback: 'The mission aligns, though the brief is for a café.' },
          { id: 'fitness', label: 'Fitness studio', detail: 'A community space for movement and wellness.', score: 38, feedback: 'Community is relevant, but the offer drifts from the brief.' },
          { id: 'technology', label: 'Technology startup', detail: 'A product-led company solving a digital problem.', score: 20, feedback: 'This does not match the café brief.' },
        ],
      },
      {
        id: 'brand-name',
        type: 'text',
        prompt: 'What will you call your café?',
        hint: 'Use a name that is easy to remember and pronounce.',
        placeholder: 'For example, Common Ground',
      },
      {
        id: 'audience',
        type: 'choice',
        prompt: 'Who is your primary audience?',
        hint: 'A clear target audience makes brand decisions more focused.',
        options: [
          { id: 'eco-locals', label: 'Eco-conscious people in the neighborhood', detail: 'Locals who value community and lower-waste choices.', score: 100, feedback: 'A focused local audience fits the café and its mission.' },
          { id: 'outdoor-travelers', label: 'Outdoor adventurers across the country', detail: 'A broad audience interested in sustainable gear.', score: 65, feedback: 'The sustainability interest fits, but the audience is less local.' },
          { id: 'discount-shoppers', label: 'Shoppers looking for the lowest price', detail: 'People who prioritize price above other factors.', score: 32, feedback: 'Price alone may conflict with a quality, low-waste experience.' },
          { id: 'corporate', label: 'Large corporate catering buyers', detail: 'Organizations ordering food and drinks at scale.', score: 48, feedback: 'This could be a secondary audience, but misses the neighborhood focus.' },
        ],
      },
      {
        id: 'palette',
        type: 'choice',
        prompt: 'Choose a visual color direction.',
        hint: 'Pick the palette that best communicates the café’s promise.',
        options: [
          { id: 'earth', label: 'Leaf green · oat · warm brown', detail: 'Natural, calm, and grounded.', score: 100, feedback: 'Earthy colors reinforce a welcoming low-waste brand.' },
          { id: 'sunny', label: 'Navy · bright yellow · white', detail: 'Clear, energetic, and high contrast.', score: 66, feedback: 'A strong palette, though it says less about the café’s low-waste values.' },
          { id: 'soft', label: 'Terracotta · cream · sage', detail: 'Warm, personal, and thoughtfully crafted.', score: 88, feedback: 'Warm tones fit a neighborhood café and its thoughtful approach.' },
          { id: 'neon', label: 'Black · neon pink · electric blue', detail: 'Loud, digital, and nightlife-inspired.', score: 28, feedback: 'This bold direction may feel disconnected from the brief.' },
        ],
      },
      {
        id: 'personality',
        type: 'choice',
        prompt: 'What should the brand feel like?',
        hint: 'Choose the personality customers should recognize in every interaction.',
        options: [
          { id: 'warm', label: 'Warm and community-minded', detail: 'Approachable, generous, and rooted in the neighborhood.', score: 100, feedback: 'A community-first personality is a natural fit.' },
          { id: 'challenger', label: 'Bold and disruptive', detail: 'Confident, provocative, and eager to challenge habits.', score: 68, feedback: 'A challenger voice can work, but keep the café approachable.' },
          { id: 'expert', label: 'Exclusive and premium', detail: 'Polished, selective, and focused on connoisseurs.', score: 44, feedback: 'A premium feel can alienate the welcoming local audience.' },
          { id: 'playful', label: 'Playful and irreverent', detail: 'Fun, surprising, and full of personality.', score: 76, feedback: 'Playfulness can make sustainability feel accessible.' },
        ],
      },
      {
        id: 'positioning',
        type: 'choice',
        prompt: 'How will you position the café?',
        hint: 'Choose the clearest reason for local customers to remember you.',
        options: [
          { id: 'community', label: 'The neighborhood’s low-waste gathering place', detail: 'Local connection and sustainable everyday habits.', score: 100, feedback: 'This combines the café’s local role with its low-waste promise.' },
          { id: 'cheapest', label: 'The cheapest coffee around', detail: 'Compete primarily on price.', score: 30, feedback: 'Competing only on price weakens your distinctive story.' },
          { id: 'premium', label: 'Rare imported coffee for experts', detail: 'A premium specialist destination.', score: 42, feedback: 'This shifts attention away from community and waste reduction.' },
          { id: 'convenience', label: 'The fastest takeaway on the block', detail: 'Speed and convenience above all.', score: 66, feedback: 'Convenience matters, but it does not express your strongest point of difference.' },
        ],
      },
    ],
  },
  {
    id: 'ad-campaign-sprint',
    title: 'Ad Campaign Sprint',
    category: 'Paid advertising',
    level: '5 decisions · 6 minutes',
    description: 'Plan a launch campaign without wasting the budget.',
    iconName: 'megaphone',
    color: 'orange',
    brief: 'Launch a reusable water bottle for busy, sustainability-minded commuters. Your total media budget is $10,000.',
    instructions: 'Choose a channel, audience, and campaign goal, then split the full budget. Finish by selecting a practical creative strategy.',
    questions: [
      {
        id: 'channel',
        type: 'choice',
        prompt: 'Which channel should lead the launch?',
        hint: 'Pick a channel that can introduce a visual product to a defined audience.',
        options: [
          { id: 'short-video', label: 'Short-form social video', detail: 'Show the product in everyday commuter routines.', score: 100, feedback: 'A visual demonstration can make the product’s benefits easy to grasp.' },
          { id: 'search', label: 'Search ads only', detail: 'Reach people already looking for reusable bottles.', score: 78, feedback: 'High intent is valuable, but search alone may limit launch discovery.' },
          { id: 'print', label: 'Local print placements', detail: 'Build presence in neighborhood publications.', score: 48, feedback: 'Local print can help, though it is less precise for this launch.' },
          { id: 'broadcast', label: 'National television', detail: 'Buy broad reach with a large production.', score: 26, feedback: 'Broad TV reach is difficult to justify with this budget and niche audience.' },
        ],
      },
      {
        id: 'audience',
        type: 'choice',
        prompt: 'Who should see the campaign first?',
        hint: 'A specific audience makes the media plan more efficient.',
        options: [
          { id: 'commuters', label: 'Sustainability-minded urban commuters', detail: 'People who travel daily and want practical reusable gear.', score: 100, feedback: 'This closely matches the product and use case.' },
          { id: 'everyone', label: 'Everyone aged 18 and over', detail: 'Maximize the potential audience size.', score: 35, feedback: 'A very broad audience can waste budget on people unlikely to care.' },
          { id: 'collectors', label: 'Luxury accessory collectors', detail: 'People seeking premium status products.', score: 44, feedback: 'Some may value design, but this is not the clearest audience fit.' },
          { id: 'parents', label: 'Parents shopping for school supplies', detail: 'Families buying items for children.', score: 63, feedback: 'Reusable bottles fit this audience, but it is not the launch’s primary use case.' },
        ],
      },
      {
        id: 'objective',
        type: 'choice',
        prompt: 'What is the campaign’s primary objective?',
        hint: 'Choose one measurable goal for the launch period.',
        options: [
          { id: 'awareness', label: 'Build qualified awareness', detail: 'Introduce the bottle and its most distinctive benefit.', score: 100, feedback: 'Awareness is a sensible first objective for a new product launch.' },
          { id: 'sales', label: 'Drive immediate purchases only', detail: 'Optimize every impression for a direct sale.', score: 72, feedback: 'Sales matter, but new audiences may need to understand the product first.' },
          { id: 'followers', label: 'Collect as many followers as possible', detail: 'Grow the social account regardless of intent.', score: 42, feedback: 'Follower count alone does not tell you whether the campaign is working.' },
          { id: 'virality', label: 'Make the campaign go viral', detail: 'Focus on reach without a defined audience.', score: 32, feedback: 'Virality is difficult to control and is not a measurable business objective.' },
        ],
      },
      {
        id: 'budget',
        type: 'budget',
        prompt: 'Allocate the complete $10,000 media budget.',
        hint: 'Enter amounts in $500 increments. The total must equal $10,000.',
        budget: 10000,
        increment: 500,
        channels: [
          { id: 'social', label: 'Short-form social', suggested: 3500 },
          { id: 'creators', label: 'Creator partnerships', suggested: 3000 },
          { id: 'search', label: 'Paid search', suggested: 2000 },
          { id: 'email', label: 'Email / retargeting', suggested: 1500 },
        ],
      },
      {
        id: 'strategy',
        type: 'choice',
        prompt: 'Which creative strategy will you use?',
        hint: 'Make the product benefit tangible instead of relying on vague claims.',
        options: [
          { id: 'demo', label: 'Show a week of everyday use', detail: 'Pair practical demonstrations with a specific waste-reduction claim.', score: 100, feedback: 'A relatable demonstration makes the benefit credible and memorable.' },
          { id: 'discount', label: 'Lead with a permanent discount', detail: 'Use price cuts as the primary reason to buy.', score: 54, feedback: 'Discounts can prompt action but may not build lasting product value.' },
          { id: 'vague', label: 'Use broad “save the planet” claims', detail: 'Keep the benefit emotional but unspecific.', score: 32, feedback: 'Specific, supportable claims are more trustworthy than broad promises.' },
          { id: 'features', label: 'List every technical feature', detail: 'Prioritize a long product-specification list.', score: 69, feedback: 'Features help, but connect them to a customer’s everyday needs.' },
        ],
      },
    ],
  },
  {
    id: 'social-buzz',
    title: 'Social Buzz',
    category: 'Social media',
    level: '6 decisions · 5 minutes',
    description: 'Shape a social launch people want to join.',
    iconName: 'share-2',
    color: 'emerald',
    brief: 'Help a small neighborhood bakery introduce a new weekend sourdough range on social media.',
    instructions: 'Choose a target audience, content, hashtags, and publishing approach. Then answer two quick marketing questions.',
    questions: [
      {
        id: 'audience',
        type: 'choice',
        prompt: 'Who is the most useful audience to reach?',
        hint: 'Think about who can realistically visit the bakery this weekend.',
        options: [
          { id: 'locals', label: 'People who live or work nearby', detail: 'Local customers who can visit the bakery.', score: 100, feedback: 'A local audience can act on the weekend offer.' },
          { id: 'global', label: 'Food fans around the world', detail: 'Maximize broad international reach.', score: 32, feedback: 'Global reach is less valuable if people cannot visit.' },
          { id: 'chefs', label: 'Professional restaurant buyers', detail: 'Businesses purchasing wholesale ingredients.', score: 55, feedback: 'This could be a separate business goal, but misses the consumer launch.' },
          { id: 'students', label: 'Students seeking free events', detail: 'A broad group attracted mainly by giveaways.', score: 48, feedback: 'Giveaways may attract attention without repeat bakery visits.' },
        ],
      },
      {
        id: 'format',
        type: 'multi',
        minSelections: 1,
        maxSelections: 2,
        idealSelections: 2,
        prompt: 'Which content formats best show fresh sourdough?',
        hint: 'Choose one or two formats that make the product feel fresh and tangible.',
        options: [
          { id: 'reel', label: 'Behind-the-scenes short video', detail: 'Show the loaf coming out of the oven and being sliced.', score: 100, feedback: 'A short sensory video makes freshness and craft easy to see.' },
          { id: 'carousel', label: 'A fresh product photo carousel', detail: 'Show the loaf, crumb, and a serving idea.', score: 100, feedback: 'Original product photos make the offer concrete and easy to browse.' },
          { id: 'story', label: 'A quick weekend story reminder', detail: 'Share opening times and availability.', score: 86, feedback: 'A timely story reminder is useful when people are making weekend plans.' },
          { id: 'text', label: 'A text-only announcement', detail: 'Share the details without product imagery.', score: 42, feedback: 'The information is clear, but the format misses a sensory product.' },
          { id: 'generic-stock', label: 'A generic stock photo', detail: 'Use an unrelated bakery image.', score: 22, feedback: 'Original product imagery is more credible and distinctive.' },
        ],
      },
      {
        id: 'hashtags',
        type: 'multi',
        minSelections: 2,
        maxSelections: 3,
        idealSelections: 2,
        prompt: 'Choose 2–3 relevant hashtags.',
        hint: 'Pair a local discovery hashtag with a relevant product hashtag.',
        options: [
          { id: 'local', label: '#YourNeighborhood', detail: 'Connect the post with nearby discovery.', score: 100, feedback: 'A local tag helps nearby customers discover the offer.' },
          { id: 'product', label: '#FreshSourdough', detail: 'Describe the product in a relevant way.', score: 100, feedback: 'A specific product tag is more useful than an unrelated trend.' },
          { id: 'bakery', label: '#NeighborhoodBakery', detail: 'Reinforce the local business category.', score: 90, feedback: 'A relevant local category tag can help people find the bakery.' },
          { id: 'trending', label: '#ViralEverything', detail: 'Use a broad tag unrelated to the product.', score: 20, feedback: 'Unrelated trending tags can attract the wrong audience.' },
          { id: 'random', label: '#MondayMood', detail: 'Add a popular but unrelated tag.', score: 15, feedback: 'A popular tag is not useful if it does not match the post.' },
        ],
      },
      {
        id: 'timing',
        type: 'choice',
        prompt: 'How should the bakery time its posts?',
        hint: 'Connect the post timing to when people are deciding what to buy.',
        options: [
          { id: 'morning-reminder', label: 'Tease Friday, remind Saturday morning', detail: 'Build anticipation and post when weekend plans are forming.', score: 100, feedback: 'A teaser and timely reminder support both anticipation and action.' },
          { id: 'random', label: 'Post whenever the team has spare time', detail: 'Use no planned schedule.', score: 38, feedback: 'A simple schedule makes it easier to reach people at useful moments.' },
          { id: 'daily', label: 'Post the same message several times daily', detail: 'Maximize frequency regardless of audience response.', score: 34, feedback: 'Excessive repetition can fatigue followers.' },
          { id: 'after', label: 'Announce it Sunday evening', detail: 'Share the news after the weekend range has sold.', score: 20, feedback: 'Post before and during the offer, not after it has ended.' },
        ],
      },
      {
        id: 'engagement',
        type: 'choice',
        prompt: 'What is the best way to encourage useful engagement?',
        hint: 'Invite a response that helps customers imagine their own visit.',
        options: [
          { id: 'question', label: 'Ask how customers like to serve sourdough', detail: 'Invite relevant replies and respond to questions.', score: 100, feedback: 'A relevant question invites authentic conversation and useful ideas.' },
          { id: 'bait', label: 'Ask people to comment anything for a prize', detail: 'Optimize for comment volume alone.', score: 42, feedback: 'Engagement bait can produce shallow interactions instead of interest.' },
          { id: 'ignore', label: 'Disable comments', detail: 'Avoid conversations after publishing.', score: 22, feedback: 'Conversation is an opportunity to help people and build community.' },
          { id: 'broadcast', label: 'Post but never reply', detail: 'Treat social media like a one-way billboard.', score: 48, feedback: 'Replying helps turn attention into a relationship.' },
        ],
      },
      {
        id: 'measurement',
        type: 'choice',
        prompt: 'Which result best shows whether this local launch worked?',
        hint: 'Use a result tied to the bakery’s weekend business goal.',
        options: [
          { id: 'visits', label: 'Offer redemptions and weekend visits', detail: 'Track a simple code or ask customers how they heard about it.', score: 100, feedback: 'These measures connect social activity to real local action.' },
          { id: 'likes', label: 'Likes alone', detail: 'Count reactions without other context.', score: 45, feedback: 'Likes show interest, but not whether people visited or bought.' },
          { id: 'followers', label: 'Follower count only', detail: 'Measure account growth regardless of intent.', score: 38, feedback: 'Follower growth is not the same as a successful local launch.' },
          { id: 'impressions', label: 'Impressions with no action tracking', detail: 'Count views but not outcomes.', score: 55, feedback: 'Reach is useful context; connect it to visits or redemptions too.' },
        ],
      },
    ],
  },
]

export function scoreQuestion(question, answer) {
  if (question.type === 'text') {
    const length = typeof answer === 'string' ? answer.trim().length : 0
    return length >= 4 ? 100 : 0
  }

  if (question.type === 'budget') {
    const amounts = answer && typeof answer === 'object' ? answer : {}
    const total = question.channels.reduce(
      (sum, channel) => sum + (Number(amounts[channel.id]) || 0),
      0,
    )
    if (total !== question.budget) return 0
    const difference = question.channels.reduce(
      (sum, channel) => sum + Math.abs((Number(amounts[channel.id]) || 0) - channel.suggested),
      0,
    )
    return Math.max(0, Math.round(100 - (difference / (2 * question.budget)) * 100))
  }

  if (question.type === 'multi') {
    if (!Array.isArray(answer) || answer.length < question.minSelections) return 0
    const selectedScores = answer.map(
      (id) => question.options.find((option) => option.id === id)?.score,
    )
    if (selectedScores.some((score) => !Number.isFinite(score))) return 0
    const average = selectedScores.reduce((sum, score) => sum + score, 0) / selectedScores.length
    const extraSelections = Math.max(0, answer.length - question.idealSelections)
    return Math.max(0, Math.round(average - extraSelections * 10))
  }

  const selected = question.options?.find((option) => option.id === answer)
  return selected?.score ?? 0
}

export function scoreGame(game, answers) {
  const questionResults = game.questions.map((question) => {
    const score = scoreQuestion(question, answers[question.id])
    let feedback

    if (question.type === 'text') {
      feedback = score
        ? 'A concise, memorable name gives the rest of the brand a useful anchor.'
        : 'Try a brand name with at least four characters.'
    } else if (question.type === 'budget') {
      feedback = `You allocated $${Object.values(answers[question.id] || {}).reduce((sum, amount) => sum + (Number(amount) || 0), 0).toLocaleString()} of $${question.budget.toLocaleString()}. A balanced mix gives the launch more than one way to reach its audience.`
    } else if (question.type === 'multi') {
      const selectedOptions = Array.isArray(answers[question.id])
        ? answers[question.id]
        : []
      feedback = selectedOptions
        .map((id) => question.options.find((option) => option.id === id)?.feedback)
        .filter(Boolean)
        .join(' ')
        || 'Choose a focused set of relevant options.'
    } else {
      feedback = question.options.find((option) => option.id === answers[question.id])?.feedback
        || 'Review your choice and its fit with the campaign brief.'
    }

    return { id: question.id, prompt: question.prompt, score, feedback }
  })

  const score = Math.round(
    questionResults.reduce((sum, result) => sum + result.score, 0) /
      questionResults.length,
  )

  return { score, questionResults }
}

export function getScoreFeedback(score, difficulty) {
  const thresholds = {
    beginner: { excellent: 80, good: 60 },
    intermediate: { excellent: 86, good: 70 },
    advanced: { excellent: 92, good: 78 },
  }
  const level = thresholds[difficulty] || thresholds.beginner

  if (score >= level.excellent) {
    return 'Excellent strategic thinking. Your decisions fit the brief and work together.'
  }
  if (score >= level.good) {
    return 'Good progress. Review the decision notes and look for ways to sharpen the fit.'
  }
  return 'Every round is practice. Revisit the brief, then try a more focused strategy.'
}
