import { ChallengeConfig } from '../types';

export function verifyChallenge(
  config: ChallengeConfig,
  userInput: any
): boolean {
  switch (config.type) {
    case 'image':
      return verifyImageChallenge(config.solution as number[], userInput);
    case 'click':
      return verifyClickChallenge(config.solution as number, userInput);
    case 'input':
      return verifyInputChallenge(config.solution as string, userInput);
    case 'math':
      return verifyMathChallenge(config.solution as number, userInput);
    case 'drag-drop':
      return verifyDragDropChallenge(config.solution as object, userInput);
    case 'shuffle':
      return verifyShuffleChallenge(config.solution as number[], userInput);
    default:
      return false;
  }
}

function verifyImageChallenge(solution: number[], userInput: number[]): boolean {
  if (!Array.isArray(userInput) || userInput.length !== solution.length) {
    return false;
  }
  const sortedSolution = [...solution].sort((a, b) => a - b);
  const sortedInput = [...userInput].sort((a, b) => a - b);
  return sortedSolution.every((val, idx) => val === sortedInput[idx]);
}

function verifyClickChallenge(solution: number, userInput: number): boolean {
  return solution === userInput;
}

function verifyInputChallenge(solution: string, userInput: string): boolean {
  return solution.toLowerCase().trim() === userInput.toLowerCase().trim();
}

function verifyMathChallenge(solution: number, userInput: number | string): boolean {
  const numInput = typeof userInput === 'string' ? parseFloat(userInput) : userInput;
  return !isNaN(numInput) && Math.abs(numInput - solution) < 0.01;
}

function verifyDragDropChallenge(solution: object, userInput: object): boolean {
  if (!userInput || typeof userInput !== 'object') return false;
  
  for (const [category, items] of Object.entries(solution)) {
    const userItems = (userInput as any)[category];
    if (!Array.isArray(userItems)) return false;
    
    const solutionItems = items as string[];
    if (userItems.length !== solutionItems.length) return false;
    
    const sortedSolution = [...solutionItems].sort();
    const sortedUser = [...userItems].sort();
    if (!sortedSolution.every((val, idx) => val === sortedUser[idx])) {
      return false;
    }
  }
  return true;
}

function verifyShuffleChallenge(solution: number[], userInput: number[]): boolean {
  if (!Array.isArray(userInput) || userInput.length !== solution.length) {
    return false;
  }
  return solution.every((val, idx) => val === userInput[idx]);
}

export function isVerificationExpired(expiresAt: Date | null): boolean {
  if (!expiresAt) return false;
  return new Date() > expiresAt;
}

export function shouldAllowRetry(
  attemptCount: number,
  maxAttempts: number | undefined
): boolean {
  if (maxAttempts === undefined) return true;
  return attemptCount < maxAttempts;
}
