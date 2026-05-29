import { useState, type SubmitEvent } from "react";
import { Button } from "./Button";
import { useHabit } from "../context/useHabit";

export function HabitForm() {
  const context = useHabit();
  const [name, setName] = useState("");
  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (name.trim() === "") return;
    setName("");
    context.addHabit(name);
  }
  return (
    <form className="flex gap-2" onSubmit={handleSubmit}>
      <input
        type="text"
        className="flex-1 rounded-lg
         bg-zinc-800 px-4 py-2 outline-none 
         focus-visible:ring-2 focus-visible:ring-violet-500"
        placeholder="Add a new habit..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Button
        disabled={name.trim() === ""}
        className="rounded-lg px-4 py-2 font-bold"
      >
        Add Habit
      </Button>
    </form>
  );
}
