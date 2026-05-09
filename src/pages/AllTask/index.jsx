import { useState } from "react";
import { Users, Filter, Plus, Lock, Star } from "lucide-react";
import KanbanBoard from "./KanbanBoard";
import TaskStats from "./TaskStats";
import { initialTasks } from "./data";

export default function AllTask() {
    const [tasks, setTasks] = useState(initialTasks);

    return (
        <div className="h-full flex flex-col p-6 max-w-[1600px] mx-auto w-full">
            {/* Breadcrumb */}
            <div className="text-sm text-gray-500 flex items-center gap-2 mb-4 font-medium transition-opacity">
                <span>Task</span>
                <span>/</span>
                <span className="flex items-center gap-1"><Users className="w-4 h-4" /> All Task</span>
            </div>

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Product Development</h1>
                        <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                        <span className="bg-secondary/10 text-secondary text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 border border-secondary/20">
                            <Lock className="w-3 h-3" /> PRIVATE
                        </span>
                    </div>
                </div>

                {/* Actions - specific to task */}
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 text-gray-600 font-medium px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors border border-transparent">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 font-medium px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors border border-transparent">
                        <Users className="w-4 h-4" /> Share
                    </button>
                    <button className="flex items-center gap-2 bg-primary text-white font-medium px-4 py-2 rounded-lg shadow-sm hover:opacity-90 transition-opacity">
                        <Plus className="w-4 h-4" /> New Task
                    </button>
                </div>
            </div>

            <div className="flex flex-1 gap-6 min-h-0 overflow-hidden">
                {/* Board */}
                <div className="flex-1 overflow-x-auto pb-4">
                    <KanbanBoard tasks={tasks} setTasks={setTasks} />
                </div>

                {/* Stats Panel */}
                <div className="hidden min-[1100px]:block shrink-0">
                    <TaskStats tasks={tasks} />
                </div>
            </div>
        </div>
    );
}
