let currentToken: string | null = null;

export const tokenStore = {
  get(): string | null { return currentToken; },
  set(token: string): void { currentToken = token; },
  clear(): void { currentToken = null; },
};
