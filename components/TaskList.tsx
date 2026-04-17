"use client";
import { useSelector } from "react-redux";

export default function TaskList() {
  const tasks = useSelector((state: any) => state.tasks.tasks);

  return (
    <div>
      <h3>All Tasks</h3>

      {tasks.map((t: any, i: number) => (
        <div
          key={i}
          style={{
            border: "1px solid white",
            padding: "10px",
            margin: "10px",
          }}
        >
          <p><b>Title:</b> {t.title}</p>
          <p><b>Description:</b> {t.description}</p>
          <p><b>Assigned To:</b> {t.assignedTo}</p>
          <p><b>Due Date:</b> {t.dueDate}</p>
          <p><b>Priority:</b> {t.priority}</p>
          <p><b>Status:</b> {t.status}</p>
        </div>
      ))}
    </div>
  );
}