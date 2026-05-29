import { isSameDay } from "date-fns";
import { HabitContext, type Habit, type HabitProviderProps } from "./useHabit";

import { useLocalStorage } from "../hooks/useLocalStorage";

export function HabitProvider({ children }: HabitProviderProps) {
  const [habits, setHabits] = useLocalStorage<Habit[]>("Habits", []);
  function addHabit(name: string) {
    // console.log(name);
    setHabits((current) => [
      ...current,
      { id: crypto.randomUUID(), name, completions: [] },
    ]);
  }
  function deleteHabit(id: string) {
    setHabits((current) => current.filter((el) => el.id !== id));
  }
  function toggleHabit(id: string, date: Date) {
    setHabits((current) => {
      return current.map((habit) => {
        if (habit.id !== id) return habit;
        const alreadyDone = habit.completions.some((c) => isSameDay(c, date));
        const completions = alreadyDone
          ? habit.completions.filter((c) => !isSameDay(c, date))
          : [...habit.completions, date];
        return { ...habit, completions };
      });
    });
  }
  return (
    <HabitContext value={{ habits, addHabit, toggleHabit, deleteHabit }}>
      {children}
    </HabitContext>
  );
}
