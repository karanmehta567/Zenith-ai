import { Dumbbell, Info } from "lucide-react"
import type { DaySchedule, Exercise } from "../../types"
import { Card } from "../ui/card"

interface PlanDisplayProps{
    weeklySchedule:DaySchedule[]
}
function ExerciseRow({exercise,index}:{exercise:Exercise,index:number}){
    return(
        <tr className="border-b border-border last:border-0 hover:bg-border/50 transition-colors">
            <td className="py-4 pr-4 text-xs sm:text-sm">
                <div className="flex items-start gap-2 sm:gap-3">
                    <span className="text-muted w-5 flex-shrink-0 text-right">{index+1}.</span>
                    <div className="min-w-0">
                        <p className="font-semibold sm:font-medium">{exercise.name}</p>
                        {exercise.notes&&(
                            <p className="text-xs text-muted mt-1 flex items-center gap-1 break-words">
                                <Info className="w-3 h-3 flex-shrink-0"/>
                                {exercise.notes}
                            </p>
                        )}
                    </div>
                </div>
            </td>
            <td className="py-4 px-2 sm:px-4 text-center whitespace-nowrap text-xs sm:text-sm">
                <span className="text-accent font-semibold">{exercise.sets}</span>
                <span className="text-muted"> × </span>
                <span>{exercise.reps}</span>
            </td>
            <td className="py-4 px-2 sm:px-4 text-center text-xs sm:text-sm">
                <span className="text-muted">{exercise.rest}</span>
            </td>
            <td className="py-4 px-2 sm:px-4 text-center">
            <span
            className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs sm:text-sm font-semibold 
                ${
                exercise.rpe >= 8
                    ? `bg-red-500/10 text-red-400`
                    : exercise.rpe >= 7
                    ? "bg-yellow-500/10 text-yellow-400"
                    : "bg-green-500/10 text-green-400"
                }`}
            >
            {exercise.rpe}
            </span>
        </td>
        </tr>
    )
}
function DayCard({schedule}:{schedule:DaySchedule}){
    return (
        <Card variant="bordered" className="overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4">
                <div>
                    <h3 className="font-bold text-lg sm:font-semibold">{schedule.day}</h3>
                    <p className="text-xs sm:text-sm text-accent font-medium">{schedule.focus}</p>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-muted bg-border/50 px-3 py-1 rounded-lg">
                    <Dumbbell className='h-4 w-4'/>
                    <span>{schedule.exercises.length} exercises</span>
                </div>
            </div>
            <div className="overflow-x-auto -mx-6 px-6">
                <table className="w-full text-xs sm:text-sm">
                    <thead>
                        <tr className="text-muted text-xs uppercase tracking-wider border-b border-border">
                            <th className="text-left py-3 pr-2 font-semibold">Exercise</th>
                            <th className="py-3 px-2 font-semibold whitespace-nowrap">Sets × Reps</th>
                            <th className="py-3 px-2 font-semibold whitespace-nowrap">Rest</th>
                            <th className="py-3 px-2 font-semibold">RPE</th>
                        </tr>
                    </thead>
                    <tbody>
                        {schedule.exercises.map((exercise,key)=>(
                            <ExerciseRow key={key} exercise={exercise} index={key}/>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    )
}
export function PlanDisplay({weeklySchedule}:PlanDisplayProps){
    return (
        <div className="space-y-5 mb-8">
            {
                weeklySchedule.map((schedule,key)=>(
                    <DayCard key={key} schedule={schedule}/>
                ))
            }
        </div>
    )
}