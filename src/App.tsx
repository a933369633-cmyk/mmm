import TaskBoard from './components/TaskBoard';
import type { Task } from './types';

const tasks: Task[] = [
  { id: 1, title: 'Изучить React', isCompleted: true },
  { id: 2, title: 'Сделать практику 1.4', isCompleted: false },
  { id: 3, title: 'Проверить типизацию', isCompleted: false },
];

export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Список задач (TaskBoard)</h1>
      <TaskBoard tasks={tasks} />
    </div>
  );
}
