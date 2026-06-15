export type AlgorithmExample = {
  name: string;
  run: () => string;
};

export const createPlaceholder = (name: string): AlgorithmExample => ({
  name,
  run: () => 'not implemented yet',
});
