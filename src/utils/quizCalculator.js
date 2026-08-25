import quizData from '../data/quiz.json'
import careers from '../data/careers.json'

const TRAIT_KEYS = Object.keys(quizData.traits)

export function createEmptyScores() {
  return TRAIT_KEYS.reduce((acc, key) => {
    acc[key] = 0
    return acc
  }, {})
}

export function calculateTraitScores(answers) {
  const scores = createEmptyScores()
  quizData.questions.forEach((question) => {
    const optionId = answers[question.id]
    if (!optionId) return
    const option = question.options.find((o) => o.id === optionId)
    if (!option) return
    Object.entries(option.scores).forEach(([trait, value]) => {
      if (scores[trait] === undefined) scores[trait] = 0
      scores[trait] += value
    })
  })
  return scores
}

export function rankTraits(scores) {
  const total = Object.values(scores).reduce((sum, v) => sum + v, 0) || 1
  return Object.entries(scores)
    .map(([id, score]) => ({
      id,
      score,
      percent: Math.round((score / total) * 100),
      ...quizData.traits[id],
    }))
    .sort((a, b) => b.score - a.score)
}

function careerAffinity(career, scores, maxScore) {
  const tags = career.quizTags || []
  if (!tags.length) return 0
  const raw = tags.reduce((sum, tag) => sum + (scores[tag] || 0), 0)
  const ceiling = tags.length * maxScore || 1
  return raw / ceiling
}

export function matchCareers(scores, limit = 6) {
  const maxScore = Math.max(...Object.values(scores), 1)
  const scored = careers.map((career) => {
    const affinity = careerAffinity(career, scores, maxScore)
    const popularityBoost = (career.popularity ?? 60) / 100
    const blended = affinity * 0.86 + popularityBoost * 0.14
    const percent = Math.round(Math.min(98, Math.max(42, blended * 100)))
    return { career, percent }
  })
  return scored.sort((a, b) => b.percent - a.percent || b.career.popularity - a.career.popularity).slice(0, limit)
}

export function buildResult(answers) {
  const scores = calculateTraitScores(answers)
  const traits = rankTraits(scores)
  const top = traits[0]
  const matches = matchCareers(scores).map((m) => ({
    id: m.career.id,
    title: m.career.title,
    industry: m.career.industry,
    image: m.career.image,
    percent: m.percent,
  }))

  return {
    completedAt: new Date().toISOString(),
    answers,
    scores,
    traits: traits.map((t) => ({ id: t.id, label: t.label, score: t.score, percent: t.percent })),
    topTrait: top ? top.id : null,
    direction: top ? top.stream : 'General Studies',
    summary: top ? top.summary : '',
    matches,
    answeredCount: Object.keys(answers).length,
    totalQuestions: quizData.questions.length,
  }
}

export const quizQuestions = quizData.questions
export const quizTraits = quizData.traits

export default buildResult
