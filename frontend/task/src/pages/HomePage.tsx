import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import authApi from "../api/authApi";
import taskApi, { type CreateTaskData, type Task } from "../api/taskApi";
import TaskDetailsModal from "../components/TaskDetailsModal";
import TaskForm from "../components/TaskForm";

function HomePage() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  useEffect(() => {
    taskApi
      .getAll()
      .then(setTasks)
      .catch(() => navigate("/login"))
      .finally(() => setLoading(false));
  }, [navigate]);

  const createTask = async (data: CreateTaskData) => {
    setCreating(true);
    setError("");
    try {
      const task = await taskApi.create(data);
      setTasks((current) => [task, ...current]);
    } catch (requestError) {
      setError(
        axios.isAxiosError(requestError)
          ? requestError.response?.data?.detail || "Could not create the task."
          : "Could not create the task.",
      );
    } finally {
      setCreating(false);
    }
  };

  const toggleTask = async (task: Task) => {
    const updated = await taskApi.update(task.id, { is_completed: !task.is_completed });
    setTasks((current) => current.map((item) => (item.id === updated.id ? updated : item)));
  };

  const deleteTask = async (id: number) => {
    await taskApi.remove(id);
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  const logout = async () => {
    await authApi.logout();
    navigate("/login");
  };

  const pendingCount = tasks.filter((task) => !task.is_completed).length;

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Task Manager</h1>
            <p className="text-sm text-slate-500">{pendingCount} pending tasks</p>
          </div>
          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <TaskForm loading={creating} onCreate={createTask} />
        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}

        <div>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Your tasks</h2>
              <p className="mt-1 text-sm text-slate-500">New tasks are created as pending.</p>
            </div>
          </div>

          {loading ? (
            <p className="py-12 text-center text-slate-500">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center text-slate-500">
              No tasks yet. Create your first task above.
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map((task) => (
                <article className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" key={task.id}>
                  <button
                    aria-label={task.is_completed ? "Mark as pending" : "Mark as completed"}
                    className={`mt-1 size-5 shrink-0 rounded-full border-2 ${task.is_completed ? "border-emerald-500 bg-emerald-500" : "border-slate-300 bg-white"}`}
                    onClick={() => void toggleTask(task)}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className={`font-semibold ${task.is_completed ? "text-slate-400 line-through" : "text-slate-900"}`}>{task.title}</h3>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${task.is_completed ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                        {task.is_completed ? "Completed" : "Pending"}
                      </span>
                    </div>
                    {task.description && <p className="mt-1 text-sm text-slate-500">{task.description}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      aria-label={`View ${task.title}`}
                      className="flex size-9 items-center justify-center rounded-lg text-slate-500 hover:bg-brand-50 hover:text-brand-600"
                      onClick={() => setSelectedTask(task)}
                      title="View task"
                      type="button"
                    >
                      <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12s3.5-6 9.75-6 9.75 6 9.75 6-3.5 6-9.75 6-9.75-6-9.75-6Z" />
                        <circle cx="12" cy="12" r="2.75" />
                      </svg>
                    </button>
                    <button className="text-sm font-medium text-red-500 hover:text-red-700" onClick={() => void deleteTask(task.id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      {selectedTask && <TaskDetailsModal task={selectedTask} onClose={() => setSelectedTask(null)} />}
    </main>
  );
}

export default HomePage;
