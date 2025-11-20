import React, { useMemo } from "react";
import { TodoItem } from "./TodoItem";
export const TodoList = ({ todos, filter, onToggle, onRemove }: any) => {
  const filtered = useMemo(() => {
    if (filter === "active") return todos.filter((t:any)=>!t.done);
    if (filter === "done") return todos.filter((t:any)=>t.done);
    return todos;
  }, [todos, filter]);
  return (
    <ul className="space-y-2">
      {filtered.map((t:any)=>(
        <TodoItem key={t.id} todo={t} onToggle={onToggle} onRemove={onRemove}/>
      ))}
    </ul>
  );
};