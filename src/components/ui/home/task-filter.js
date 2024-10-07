import { useState } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function TaskFilter({ tasks }) {
  const [selectedTask, setSelectedTask] = useState('')

  const handleTaskChange = (value) => {
    setSelectedTask(value)
    // Implement filtering logic here
  }

  return (
    <Select onValueChange={handleTaskChange} value={selectedTask}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select Task" />
      </SelectTrigger>
      <SelectContent>
        {tasks.map((task) => (
          <SelectItem key={task.id} value={task.id.toString()}>
            {task.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}