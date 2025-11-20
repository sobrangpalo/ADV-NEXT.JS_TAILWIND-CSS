import { useState, useCallback, useMemo, useEffect } from "react";
import { TodoList } from "../components/TodoList";
import { ThemeToggle } from "../components/ThemeToggle";
import { v4 as uuid } from "uuid";

export default function Home() {
  const STORAGE = "todos_v1";
  const [todos, setTodos] = useState<any[]>(() =>
    typeof window === "undefined" ? [] : JSON.parse(localStorage.getItem(STORAGE) || "[]")
  );
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => localStorage.setItem(STORAGE, JSON.stringify(todos)), [todos]);

  const addTodo = useCallback((e:any)=>{
    e.preventDefault();
    if(!text.trim()) return;
    setTodos(prev=>[{id:uuid(),text,done:false},...prev]);
    setText("");
  },[text]);

  const toggleTodo = useCallback(id=>{
    setTodos(prev=>prev.map(t=>t.id===id?{...t,done:!t.done}:t));
  },[]);

  const removeTodo = useCallback(id=>{
    setTodos(prev=>prev.filter(t=>t.id!==id));
  },[]);

  const stats = useMemo(()=>{
    const total=todos.length;
    const done=todos.filter(t=>t.done).length;
    return {total, done, active: total-done};
  },[todos]);

  return (
    <main className="min-h-screen p-6 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="max-w-xl mx-auto space-y-6">
        <header className="flex justify-between">
          <h1 className="text-2xl font-bold">Optimized Todo App</h1>
          <ThemeToggle/>
        </header>

        <form onSubmit={addTodo} className="flex gap-2">
          <input className="flex-1 px-3 py-2 border rounded"
            value={text} onChange={e=>setText(e.target.value)}
            placeholder="Add task..."
          />
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Add</button>
        </form>

        <div className="flex justify-between text-sm">
          <select value={filter} onChange={e=>setFilter(e.target.value)} className="border px-2 py-1 rounded">
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="done">Done</option>
          </select>
          <span>All: {stats.total} • Active: {stats.active} • Done: {stats.done}</span>
        </div>

        <TodoList todos={todos} filter={filter} onToggle={toggleTodo} onRemove={removeTodo}/>
      </div>
    </main>
  );
}