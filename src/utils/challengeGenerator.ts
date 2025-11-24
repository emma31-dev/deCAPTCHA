import { ChallengeConfig, Difficulty } from '../types';

export function generateImageChallenge(difficulty: Difficulty): ChallengeConfig {
  const objects = ['cat', 'dog', 'car', 'tree', 'house', 'flower', 'bird', 'fish'];
  const gridSizes = { easy: 3, medium: 4, hard: 5 };
  const gridSize = gridSizes[difficulty];
  
  const targetObject = objects[Math.floor(Math.random() * objects.length)];
  const targetCount = difficulty === 'easy' ? 1 : difficulty === 'medium' ? 2 : 3;
  
  const grid: string[] = [];
  const targetIndices: number[] = [];
  
  for (let i = 0; i < gridSize * gridSize; i++) {
    if (targetIndices.length < targetCount && Math.random() > 0.5) {
      grid.push(targetObject);
      targetIndices.push(i);
    } else {
      const randomObject = objects.filter(o => o !== targetObject)[
        Math.floor(Math.random() * (objects.length - 1))
      ];
      grid.push(randomObject);
    }
  }
  
  while (targetIndices.length < targetCount) {
    const idx = Math.floor(Math.random() * grid.length);
    if (!targetIndices.includes(idx)) {
      grid[idx] = targetObject;
      targetIndices.push(idx);
    }
  }

  return {
    type: 'image',
    difficulty,
    data: {
      grid,
      gridSize,
      targetObject,
      instruction: `Select all images containing ${targetObject}`,
    },
    solution: targetIndices.sort((a, b) => a - b),
  };
}

export function generateClickChallenge(difficulty: Difficulty): ChallengeConfig {
  const shapes = ['circle', 'square', 'triangle'];
  const colors = ['red', 'blue', 'green', 'yellow'];
  const counts = { easy: 3, medium: 5, hard: 7 };
  const count = counts[difficulty];
  
  const targetShape = shapes[Math.floor(Math.random() * shapes.length)];
  const targetColor = colors[Math.floor(Math.random() * colors.length)];
  
  const elements = [];
  let targetIndex = -1;
  
  for (let i = 0; i < count; i++) {
    const isTarget = targetIndex === -1 && (i === count - 1 || Math.random() > 0.6);
    elements.push({
      shape: isTarget ? targetShape : shapes[Math.floor(Math.random() * shapes.length)],
      color: isTarget ? targetColor : colors[Math.floor(Math.random() * colors.length)],
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
    });
    if (isTarget) targetIndex = i;
  }

  return {
    type: 'click',
    difficulty,
    data: {
      elements,
      instruction: `Click the ${targetColor} ${targetShape}`,
    },
    solution: targetIndex,
  };
}

export function generateInputChallenge(difficulty: Difficulty): ChallengeConfig {
  const challenges = {
    easy: [
      { question: 'What is 2 + 2?', answer: '4' },
      { question: 'What color is the sky?', answer: 'blue' },
      { question: 'How many days in a week?', answer: '7' },
    ],
    medium: [
      { question: 'What is 15 + 27?', answer: '42' },
      { question: 'What is the capital of France?', answer: 'paris' },
      { question: 'How many hours in a day?', answer: '24' },
    ],
    hard: [
      { question: 'What is 123 - 45?', answer: '78' },
      { question: 'What year did WWII end?', answer: '1945' },
      { question: 'What is 12 × 8?', answer: '96' },
    ],
  };

  const pool = challenges[difficulty];
  const selected = pool[Math.floor(Math.random() * pool.length)];

  return {
    type: 'input',
    difficulty,
    data: {
      question: selected.question,
    },
    solution: selected.answer.toLowerCase(),
  };
}

export function generateMathChallenge(difficulty: Difficulty): ChallengeConfig {
  let num1: number, num2: number, operator: string, answer: number;
  
  switch (difficulty) {
    case 'easy':
      num1 = Math.floor(Math.random() * 10) + 1;
      num2 = Math.floor(Math.random() * 10) + 1;
      operator = Math.random() > 0.5 ? '+' : '-';
      answer = operator === '+' ? num1 + num2 : Math.max(num1, num2) - Math.min(num1, num2);
      break;
    case 'medium':
      num1 = Math.floor(Math.random() * 20) + 5;
      num2 = Math.floor(Math.random() * 20) + 5;
      operator = ['+', '-', '×'][Math.floor(Math.random() * 3)];
      answer = operator === '+' ? num1 + num2 : operator === '-' ? num1 - num2 : num1 * num2;
      break;
    case 'hard':
      num1 = Math.floor(Math.random() * 50) + 10;
      num2 = Math.floor(Math.random() * 12) + 2;
      operator = ['×', '÷'][Math.floor(Math.random() * 2)];
      if (operator === '÷') {
        answer = num2;
        num1 = num2 * (Math.floor(Math.random() * 20) + 5);
      } else {
        answer = num1 * num2;
      }
      break;
  }

  return {
    type: 'math',
    difficulty,
    data: {
      equation: `${num1} ${operator} ${num2}`,
    },
    solution: answer,
  };
}

export function generateDragDropChallenge(difficulty: Difficulty): ChallengeConfig {
  const categories: Record<Difficulty, Record<string, string[]>> = {
    easy: { fruits: ['apple', 'banana'], vegetables: ['carrot', 'broccoli'] },
    medium: { animals: ['cat', 'dog', 'bird'], vehicles: ['car', 'bike', 'plane'] },
    hard: { colors: ['red', 'blue', 'green'], shapes: ['circle', 'square', 'triangle'] },
  };

  const selected = categories[difficulty];
  const [cat1, cat2] = Object.keys(selected);
  const items = [...selected[cat1], ...selected[cat2]].sort(() => Math.random() - 0.5);

  return {
    type: 'drag-drop',
    difficulty,
    data: {
      items,
      categories: [cat1, cat2],
      instruction: `Drag items to their correct category`,
    },
    solution: {
      [cat1]: selected[cat1],
      [cat2]: selected[cat2],
    },
  };
}

export function generateShuffleChallenge(difficulty: Difficulty): ChallengeConfig {
  const sizes = { easy: 2, medium: 3, hard: 4 };
  const size = sizes[difficulty];
  const pieces = Array.from({ length: size * size }, (_, i) => i);
  const shuffled = [...pieces].sort(() => Math.random() - 0.5);

  return {
    type: 'shuffle',
    difficulty,
    data: {
      pieces: shuffled,
      gridSize: size,
      instruction: 'Arrange the pieces in order',
    },
    solution: pieces,
  };
}
