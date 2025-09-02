import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Edit, Trash2 } from "lucide-react";
import { format, isAfter, isBefore, startOfDay } from "date-fns";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'completed';
  dueDate: Date;
  createdAt: Date;
}

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

const getStatusVariant = (status: Task['status']) => {
  switch (status) {
    case 'completed':
      return 'success';
    case 'in-progress':
      return 'default';
    case 'todo':
      return 'secondary';
    default:
      return 'secondary';
  }
};

const getStatusLabel = (status: Task['status']) => {
  switch (status) {
    case 'completed':
      return 'Completed';
    case 'in-progress':
      return 'In Progress';
    case 'todo':
      return 'To Do';
    default:
      return 'To Do';
  }
};

const isOverdue = (dueDate: Date, status: Task['status']) => {
  return status !== 'completed' && isBefore(dueDate, startOfDay(new Date()));
};

export const TaskCard = ({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) => {
  const overdue = isOverdue(task.dueDate, task.status);
  
  return (
    <Card className={`transition-all duration-200 hover:shadow-md ${overdue ? 'border-warning' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold leading-tight">
              {task.title}
            </CardTitle>
            {task.description && (
              <CardDescription className="mt-2 text-sm">
                {task.description}
              </CardDescription>
            )}
          </div>
          <div className="flex items-center gap-2 ml-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(task)}
              className="h-8 w-8 p-0"
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(task.id)}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Badge variant={getStatusVariant(task.status)}>
              {getStatusLabel(task.status)}
            </Badge>
            {overdue && (
              <Badge variant="destructive" className="text-xs">
                Overdue
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Calendar className="h-4 w-4" />
            <span className={overdue ? 'text-destructive font-medium' : ''}>
              {format(task.dueDate, 'MMM dd, yyyy')}
            </span>
          </div>
        </div>
        
        {task.status !== 'completed' && (
          <div className="flex gap-2 mt-4">
            {task.status === 'todo' && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onStatusChange(task.id, 'in-progress')}
                className="text-xs"
              >
                Start Task
              </Button>
            )}
            {task.status === 'in-progress' && (
              <>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onStatusChange(task.id, 'todo')}
                  className="text-xs"
                >
                  Move to Todo
                </Button>
                <Button
                  size="sm"
                  onClick={() => onStatusChange(task.id, 'completed')}
                  className="text-xs"
                >
                  Complete
                </Button>
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};