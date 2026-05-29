// import { useContext } from "react";
import { Button } from "./Button";
import { format, isFuture, isSameDay, subDays } from "date-fns";
import { useHabit, type Habit } from "../context/useHabit";

export type HabitListProps = {
  visibleDates: Date[];
};
export function HabitList({ visibleDates }: HabitListProps) {
  const context = useHabit();
  if (context.habits.length === 0) {
    return (
      <p className=" text-center text-2xl text-zinc-400 py-12">
        No Habits yet. Add one above to get started!
      </p>
    );
  } else {
    return (
      <div className="flex flex-col gap-3">
        {context.habits.map((habit) => (
          <HabitItem
            deleteHabit={context.deleteHabit}
            toggleHabit={context.toggleHabit}
            key={habit.id}
            habit={habit}
            visibleDates={visibleDates}
          />
        ))}
      </div>
    );
  }
}
type HabitItemProps = {
  habit: Habit;
  deleteHabit: (id: string) => void;
  toggleHabit: (id: string, date: Date) => void;
  visibleDates: Date[];
};
export function HabitItem({
  habit,
  deleteHabit,
  toggleHabit,
  visibleDates,
}: HabitItemProps) {
  // const habitContext = useContext(HabitContext);

  const streak = getStreak(habit.completions);
  return (
    <div className="rounded-xl bg-zinc-800 p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-medium">{habit.name}</span>
          {streak !== 0 && (
            <span className="text-sm text-amber-400">🔥 {streak}</span>
          )}
        </div>
        <Button
          variant="ghost-destructive"
          onClick={() => deleteHabit(habit.id)}
        >
          Delete
        </Button>
      </div>
      <div className="flex gap-1.5">
        {visibleDates.map((date) => (
          <Button
            className="flex flex-col flex-1 items-center gap-0.5 rounded-lg"
            key={date.toLocaleDateString()}
            disabled={isFuture(date)}
            variant={
              habit.completions.some((d) => isSameDay(d, date))
                ? "primary"
                : "secondary"
            }
            onClick={() => toggleHabit(habit.id, date)}
          >
            <span className="font-medium">{format(date, "EEE")}</span>
            <span>{format(date, "d")}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
function getStreak(completions: Date[]) {
  let streak = 0;
  let date = new Date();
  while (completions.some((c) => isSameDay(c, date))) {
    streak++;
    date = subDays(date, 1);
  }
  return streak;
}
