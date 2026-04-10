/**
 * Mock data: topics per subject.
 * Each topic can have:
 * - difficulty: 'easy' | 'medium' | 'hard'
 * - resources: array of { type, title, url } where you can attach PDFs
 *
 * To attach a PDF later:
 * - Put your file in /public/pdfs (for example)
 * - Set url: '/pdfs/your-file-name.pdf'
 */
export const topicsBySubject = {
  math: [
    {
      id: 'math-add',
      name: 'Addition',
      subjectId: 'math',
      difficulty: 'easy',
      resources: [
        {
          type: 'pdf',
          title: 'Addition practice worksheet',
          url: '/pdfs/AdditionPractice.pdf',
        },
      ],
    },
    {
      id: 'math-sub',
      name: 'Subtraction',
      subjectId: 'math',
      difficulty: 'easy',
      resources: [
        {
          type: 'pdf',
          title: 'Subtraction examples',
          url: '/pdfs/math-subtraction.pdf',
        },
      ],
    },
  ],
  science: [
    {
      id: 'sci-plants',
      name: 'Plants',
      subjectId: 'science',
      difficulty: 'medium',
      resources: [
        {
          type: 'pdf',
          title: 'Plants diagram and notes',
          url: '/pdfs/science-plants-notes.pdf',
        },
      ],
    },
    {
      id: 'sci-animals',
      name: 'Animals',
      subjectId: 'science',
      difficulty: 'medium',
      resources: [
        {
          type: 'pdf',
          title: 'Animals and their habitats',
          url: '/pdfs/science-animals-habitats.pdf',
        },
      ],
    },
  ],
  english: [
    {
      id: 'eng-abc',
      name: 'Alphabet',
      subjectId: 'english',
      difficulty: 'easy',
      resources: [
        {
          type: 'pdf',
          title: 'Alphabet chart',
          url: '/pdfs/english-alphabet-chart.pdf',
        },
      ],
    },
    {
      id: 'eng-words',
      name: 'Simple Words',
      subjectId: 'english',
      difficulty: 'medium',
      resources: [
        {
          type: 'pdf',
          title: 'Sight words list',
          url: '/pdfs/english-sight-words.pdf',
        },
      ],
    },
  ],
  physics: [
    {
      id: 'phy-motion',
      name: 'Motion and Speed',
      subjectId: 'physics',
      difficulty: 'medium',
      resources: [
        {
          type: 'pdf',
          title: 'Notes on motion and speed',
          url: '/pdfs/physics-motion-speed.pdf',
        },
      ],
    },
    {
      id: 'phy-forces',
      name: 'Forces and Newton\'s Laws',
      subjectId: 'physics',
      difficulty: 'hard',
      resources: [
        {
          type: 'pdf',
          title: 'Newton\'s laws summary',
          url: '/pdfs/physics-newtons-laws.pdf',
        },
      ],
    },
  ],
  computer: [
    {
      id: 'cs-basics',
      name: 'Computer Basics',
      subjectId: 'computer',
      difficulty: 'easy',
      resources: [
        {
          type: 'pdf',
          title: 'Introduction to computers',
          url: '/pdfs/computer-basics-intro.pdf',
        },
      ],
    },
    {
      id: 'cs-coding',
      name: 'Introduction to Coding',
      subjectId: 'computer',
      difficulty: 'medium',
      resources: [
        {
          type: 'pdf',
          title: 'Basic coding concepts',
          url: '/pdfs/computer-basic-coding.pdf',
        },
      ],
    },
  ],
  gk: [
    {
      id: 'gk-india',
      name: 'India and States',
      subjectId: 'gk',
      difficulty: 'medium',
      resources: [
        {
          type: 'pdf',
          title: 'Map of India and states',
          url: '/pdfs/gk-india-states-map.pdf',
        },
      ],
    },
    {
      id: 'gk-world',
      name: 'World Capitals',
      subjectId: 'gk',
      difficulty: 'hard',
      resources: [
        {
          type: 'pdf',
          title: 'World countries and capitals list',
          url: '/pdfs/gk-world-capitals.pdf',
        },
      ],
    },
  ],
}

export default topicsBySubject
