// Phones and tablets: a finger and no hovering mouse. Desktop never matches.
export const isTouchDevice = () =>
  window.matchMedia('(hover: none) and (pointer: coarse)').matches
