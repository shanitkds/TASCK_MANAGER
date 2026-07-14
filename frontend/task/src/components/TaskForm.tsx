import { useState, type FormEvent } from "react";
import type { CreateTaskData } from "../api/taskApi";

interface TaskFormProps {
  loading: boolean;
  onCreate: (task: CreateTaskData) => Promise<void>;
}

function TaskForm({ loading, onCreate }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onCreate({ title, description, is_completed: false });
    setTitle("");
    setDescription("");
  };

  return (
    <form className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" onSubmit={handleSubmit}>
      <h2 className="text-lg font-bold text-slate-900">Create a task</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1.5fr_auto] sm:items-start">
        <input
          className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Task title"
          required
        />
        <textarea
          className="min-h-28 resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Write task details (optional)"
        />
        <button
          className="rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
          disabled={loading}
          type="submit"
        >
          {loading ? "Adding..." : "Add task"}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
