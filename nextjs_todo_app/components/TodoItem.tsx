import React from "react";
export const TodoItem = React.memo(({ todo, onToggle, onRemove }: any) => (
  <li className={"flex justify-between p-3 border rounded " + (todo.done ? "line-through opacity-50":"")}>
    <div className="flex gap-3">
      <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
      {todo.text}
    </div>
    <button onClick={() => onRemove(todo.id)} className="px-2 py-1 bg-red-200 rounded">Delete</button>
  </li>
));