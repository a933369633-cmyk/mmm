import type { Task } from '../types';
import TaskItem from './TaskItem';

interface TaskBoardProps {
  tasks: Task[];
}

export default function TaskBoard({ tasks }: TaskBoardProps) {
  if (tasks.length === 0) {
    return <p>Задач нет</p>;
  }

  return (
    <ul style={{ paddingLeft: '20px' }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
