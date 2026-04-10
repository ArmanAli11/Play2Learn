/**
 * localStorage helpers for score and progress.
 * Used across Quiz, Result, Progress, and gamification logic.
 */
const STORAGE_KEYS = {
  USER: 'play2learn_user',
  SCORES: 'play2learn_scores',
  PROGRESS: 'play2learn_progress',
  BADGES: 'play2learn_badges',
}

function safeParse(json, fallback) {
  try {
    return json ? JSON.parse(json) : fallback
  } catch {
    return fallback
  }
}

export function loadProgress() {
  const raw = localStorage.getItem(STORAGE_KEYS.PROGRESS)
  return safeParse(raw, {})
}

export function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress))
}

/**
 * Save or update quiz progress for a single topic.
 * entry: { topicId, topicName, subjectId, subjectName, percentage }
 */
export function upsertTopicProgress(entry) {
  const progress = loadProgress()
  const prev = progress[entry.topicId] || {
    attempts: 0,
    bestScore: 0,
    lastScore: 0,
    lastPlayedAt: null,
  }

  const attempts = prev.attempts + 1
  const bestScore = Math.max(prev.bestScore || 0, entry.percentage || 0)

  progress[entry.topicId] = {
    topicId: entry.topicId,
    topicName: entry.topicName,
    subjectId: entry.subjectId,
    subjectName: entry.subjectName,
    attempts,
    bestScore,
    lastScore: entry.percentage || 0,
    lastPlayedAt: new Date().toISOString(),
  }

  saveProgress(progress)
  return progress[entry.topicId]
}

export { STORAGE_KEYS }
