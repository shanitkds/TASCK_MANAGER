import { useEffect } from "react";
import type { Task } from "../api/taskApi";

interface TaskDetailsModalProps {
  task: Task;
  onClose: () => void;
}

function TaskDetailsModal({ task, onClose }: TaskDetailsModalProps) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 py-8"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
      role="presentation"
    >
      <section
        aria-labelledby="task-details-title"
        aria-modal="true"
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
        role="dialog"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-brand-600">Task details</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900" id="task-details-title">
              {task.title}
            </h2>
          </div>
          <button
            aria-label="Close task details"
            className="flex size-9 items-center justify-center rounded-full text-2xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            onClick={onClose}
            type="button"
          >
            &times;
          </button>
        </div>

        <div className="mt-5">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${task.is_completed ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
            {task.is_completed ? "Completed" : "Pending"}
          </span>
          <p className="mt-5 whitespace-pre-wrap break-words text-slate-600">
            {task.description || "No description was added."}
          </p>
        </div>

        <div className="mt-7 border-t border-slate-100 pt-4 text-xs text-slate-400">
          Created {new Date(task.created_at).toLocaleString()}
        </div>
      </section>
    </div>
  );
}

export default TaskDetailsModal;
