# FY6 & FY7 Quiz – Projektin käynnistys ja testit

## 1. Projektin luominen

```bash
# Luo uusi React + TypeScript projekti Vitellä
npm create vite@latest fysiikka-quiz -- --template react-ts
cd fysiikka-quiz
npm install
```

## 2. Tiedostorakenne

```
fysiikka-quiz/
├── src/
│   ├── App.tsx                  # Pääkomponentti
│   ├── components/
│   │   └── FysiikkaQuiz.tsx     # Quiz-komponentti (kopioi artifact tänne)
│   ├── data/
│   │   └── questions.ts         # Kysymykset omaan tiedostoon
│   ├── types/
│   │   └── quiz.ts              # TypeScript-tyypitykset
│   └── __tests__/
│       ├── FysiikkaQuiz.test.tsx # Komponenttitestit
│       └── questions.test.ts    # Datankelpoisuustestit
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 3. Asenna testiriippuvuudet

```bash
# Vitest + React Testing Library + jsdom
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

## 4. Konfiguroi Vitest

Lisää `vite.config.ts` tiedostoon:

```ts
/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    css: true,
  },
})
```

Luo `src/setupTests.ts`:

```ts
import '@testing-library/jest-dom'
```

Lisää `package.json` skripteihin:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "test:run": "vitest run",
    "test:coverage": "vitest run --coverage"
  }
}
```

## 5. Tyypitykset – `src/types/quiz.ts`

```ts
export interface Question {
  id: number
  topic: 'FY6' | 'FY7'
  category: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export interface Answer {
  qId: number
  chosen: number
  correct: number
  isCorrect: boolean
}

export type Screen = 'menu' | 'quiz' | 'results'
export type TopicFilter = 'FY6' | 'FY7' | 'ALL'
```

## 6. Kysymysdata – `src/data/questions.ts`

```ts
import { Question } from '../types/quiz'

export const allQuestions: Question[] = [
  {
    id: 1,
    topic: 'FY6',
    category: 'Ohmin laki',
    question: 'Vastuksen läpi kulkee 3,0 A virta, kun jännite on 12 V. Mikä on resistanssi?',
    options: ['4,0 Ω', '36 Ω', '0,25 Ω', '15 Ω'],
    correct: 0,
    explanation: 'Ohmin laki: R = U/I = 12 V / 3,0 A = 4,0 Ω',
  },
  // ... kopioi kaikki kysymykset artifact-tiedostosta
]
```

## 7. Testit – `src/__tests__/questions.test.ts`

```ts
import { describe, it, expect } from 'vitest'
import { allQuestions } from '../data/questions'

describe('Kysymysdata', () => {
  it('sisältää vähintään 20 kysymystä', () => {
    expect(allQuestions.length).toBeGreaterThanOrEqual(20)
  })

  it('jokaisella kysymyksellä on 4 vastausvaihtoehtoa', () => {
    allQuestions.forEach((q) => {
      expect(q.options).toHaveLength(4)
    })
  })

  it('oikea vastaus on validi indeksi (0–3)', () => {
    allQuestions.forEach((q) => {
      expect(q.correct).toBeGreaterThanOrEqual(0)
      expect(q.correct).toBeLessThanOrEqual(3)
    })
  })

  it('sisältää sekä FY6 että FY7 kysymyksiä', () => {
    const fy6 = allQuestions.filter((q) => q.topic === 'FY6')
    const fy7 = allQuestions.filter((q) => q.topic === 'FY7')
    expect(fy6.length).toBeGreaterThan(0)
    expect(fy7.length).toBeGreaterThan(0)
  })

  it('jokaisella kysymyksellä on uniikki id', () => {
    const ids = allQuestions.map((q) => q.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })

  it('jokaisella kysymyksellä on selitys', () => {
    allQuestions.forEach((q) => {
      expect(q.explanation.length).toBeGreaterThan(0)
    })
  })

  it('topic on joko FY6 tai FY7', () => {
    allQuestions.forEach((q) => {
      expect(['FY6', 'FY7']).toContain(q.topic)
    })
  })
})
```

## 8. Komponenttitestit – `src/__tests__/FysiikkaQuiz.test.tsx`

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FysiikkaQuiz from '../components/FysiikkaQuiz'

describe('FysiikkaQuiz', () => {
  it('näyttää päävalikon oletuksena', () => {
    render(<FysiikkaQuiz />)
    expect(screen.getByText('Lukion Fysiikka')).toBeInTheDocument()
    expect(screen.getByText(/FY6/)).toBeInTheDocument()
    expect(screen.getByText(/FY7/)).toBeInTheDocument()
  })

  it('siirtyy quiziin kun aihe valitaan', async () => {
    const user = userEvent.setup()
    render(<FysiikkaQuiz />)

    const fy6Button = screen.getByText(/FY6 – Sähkö/)
    await user.click(fy6Button)

    // Pitäisi näyttää kysymysnumero
    expect(screen.getByText(/1 \//)).toBeInTheDocument()
  })

  it('näyttää selityksen vastauksen jälkeen', async () => {
    const user = userEvent.setup()
    render(<FysiikkaQuiz />)

    // Valitse aihe
    await user.click(screen.getByText(/Kaikki kysymykset/))

    // Klikkaa ensimmäistä vastausvaihtoehtoa
    const options = screen.getAllByRole('button')
    const answerButtons = options.filter(
      (btn) => !btn.textContent?.includes('kysymykset')
    )
    if (answerButtons.length > 0) {
      await user.click(answerButtons[0])
    }

    // Selitys tai "Seuraava" pitäisi näkyä
    expect(
      screen.getByText(/Seuraava kysymys|Näytä tulokset/)
    ).toBeInTheDocument()
  })

  it('näyttää tulokset quizin lopussa', async () => {
    const user = userEvent.setup()
    render(<FysiikkaQuiz />)

    // Aloita FY6 quiz
    await user.click(screen.getByText(/FY6 – Sähkö/))

    // Vastaa kaikkiin kysymyksiin klikkaamalla ensimmäistä vaihtoehtoa
    for (let i = 0; i < 15; i++) {
      const buttons = screen.getAllByRole('button')
      // Etsi vastausnappi (ei "Seuraava" tai navigointi)
      const answerBtn = buttons.find(
        (b) =>
          b.textContent &&
          !b.textContent.includes('Seuraava') &&
          !b.textContent.includes('Näytä') &&
          !b.textContent.includes('Valikko') &&
          !b.textContent.includes('Yritä')
      )
      if (answerBtn) await user.click(answerBtn)

      const nextBtn = screen.queryByText(/Seuraava kysymys|Näytä tulokset/)
      if (nextBtn) await user.click(nextBtn)
    }

    // Tulokset näkyvissä
    expect(screen.getByText('Tulokset')).toBeInTheDocument()
  })

  it('pystyy palaamaan valikkoon tuloksista', async () => {
    const user = userEvent.setup()
    render(<FysiikkaQuiz />)

    await user.click(screen.getByText(/FY6 – Sähkö/))

    // Vastaa kaikkiin
    for (let i = 0; i < 15; i++) {
      const buttons = screen.getAllByRole('button')
      const answerBtn = buttons.find(
        (b) =>
          b.textContent &&
          !b.textContent.includes('Seuraava') &&
          !b.textContent.includes('Näytä')
      )
      if (answerBtn) await user.click(answerBtn)

      const nextBtn = screen.queryByText(/Seuraava kysymys|Näytä tulokset/)
      if (nextBtn) await user.click(nextBtn)
    }

    // Palaa valikkoon
    const menuBtn = screen.getByText(/Valikko/)
    await user.click(menuBtn)

    expect(screen.getByText('Lukion Fysiikka')).toBeInTheDocument()
  })
})
```

## 9. Käynnistä

```bash
# Kehityspalvelin
npm run dev

# Testit (watch mode)
npm test

# Testit kerran
npm run test:run

# Testit + kattavuusraportti
npm install -D @vitest/coverage-v8
npm run test:coverage
```

## 10. Odotetut tulokset

```
 ✓ src/__tests__/questions.test.ts (7 tests)
   ✓ sisältää vähintään 20 kysymystä
   ✓ jokaisella kysymyksellä on 4 vastausvaihtoehtoa
   ✓ oikea vastaus on validi indeksi (0–3)
   ✓ sisältää sekä FY6 että FY7 kysymyksiä
   ✓ jokaisella kysymyksellä on uniikki id
   ✓ jokaisella kysymyksellä on selitys
   ✓ topic on joko FY6 tai FY7

 ✓ src/__tests__/FysiikkaQuiz.test.tsx (5 tests)
   ✓ näyttää päävalikon oletuksena
   ✓ siirtyy quiziin kun aihe valitaan
   ✓ näyttää selityksen vastauksen jälkeen
   ✓ näyttää tulokset quizin lopussa
   ✓ pystyy palaamaan valikkoon tuloksista

 Tests: 12 passed
```
