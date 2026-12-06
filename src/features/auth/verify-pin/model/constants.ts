export const PIN_LENGTH = 4;

export const attemptsLeftText = (n: number) =>
  `Incorrect pin code. ${n} ${n === 1 ? "attempt" : "attempts"} left`;
