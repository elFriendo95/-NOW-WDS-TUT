import { createContext, useContext, type ReactNode } from "react";

export type Habit = { id: string; name: string; completions: Date[] };
export type Context = {
  habits: Habit[];
  addHabit: (name: string) => void;
  deleteHabit: (id: string) => void;
  toggleHabit: (id: string, date: Date) => void;
};
export type HabitFormProps = {
  addHabit: (name: string) => void;
};
export type HabitProviderProps = {
  children: ReactNode;
};
export const HabitContext = createContext<Context | null>(null);
export function useHabit() {
  const context = useContext(HabitContext);
  if (context === null) throw new Error("Null context");
  return context;
}
