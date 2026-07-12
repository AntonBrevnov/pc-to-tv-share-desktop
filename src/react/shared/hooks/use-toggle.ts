import { useState } from 'react';

export type UseToggleReturn = [
  value: boolean,
  toggle: () => void,
  turnOn: () => void,
  turnOff: () => void
]

export const useToggle = (initialValue: boolean = false): UseToggleReturn => {
  const [value, setValue] = useState(initialValue);

  const toggle = () => setValue(!value);
  const turnOn = () => setValue(true);
  const turnOff = () => setValue(false);

  return [value, toggle, turnOn, turnOff];
}