import type { Task } from '../types';

interface TaskItemProps {
  task: Task;
}

export default function TaskItem({ task }: TaskItemProps) {
  return (
    <li
      style={{
        textDecoration: task.isCompleted ? 'line-through' : 'none',
        color: task.isCompleted ? '#888' : '#000',
        marginBottom: '8px',
      }}
    >
      {task.title}
    </li>
  );
}
