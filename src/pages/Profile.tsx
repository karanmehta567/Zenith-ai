import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { Button } from "../components/ui/button"
import { Calendar, Dumbbell, RefreshCcw, Target, TrendingUpIcon } from "lucide-react"
import { Card } from "../components/ui/card"
import { PlanDisplay } from "../components/layouts/PlanDisplay"

export default function Profile(){
    const {user,isLoading,plan,generateplan}=useAuth()

    if(!user && !isLoading){
        return <Navigate to={'/auth/sign-in'} replace/>
    }
    if(!plan){
        return <Navigate to={'/onboarding'} replace/>
    }
    function formatDate(dateString:string){
        return new Date(dateString).toLocaleDateString('en-US',{
            month:'short',
            day:'numeric',
            year:'numeric',
            hour:'2-digit',
            minute:'2-digit'
        })
    }
    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 w-full">
                    <div className="flex-1">
                        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Training Plan</h1>
                        <p className="text-muted text-sm sm:text-base">Version {plan.version} . Created on {formatDate(plan.createdAt)} </p>
                    </div>
                    <Button variant="secondary" className="gap-2 w-full sm:w-auto" onClick={async()=>await generateplan()}>
                        <RefreshCcw className="w-4 h-4"/>
                        Regenerate Plan
                    </Button>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Card variant="bordered" className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                        <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                            <Target className="w-10 h-10 text-accent"/>
                        </div>
                        <div className="text-center sm:text-left">
                            <p className="text-sm text-muted">Goal</p>
                            <p className="font-medium text-md">{plan.overview.goal}</p>
                        </div>
                    </Card>
                    <Card variant="bordered" className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                        <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                            <Calendar className="w-10 h-10 text-accent"/>
                        </div>
                        <div className="text-center sm:text-left">
                            <p className="text-sm text-muted">Frequency</p>
                            <p className="font-medium text-md">{plan.overview.frequency}</p>
                        </div>
                    </Card>
                    <Card variant="bordered" className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                        <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                            <Dumbbell className="w-10 h-10 text-accent"/>
                        </div>
                        <div className="text-center sm:text-left">
                            <p className="text-sm text-muted">Split</p>
                            <p className="font-medium text-md">{plan.overview.split}</p>
                        </div>
                    </Card>
                    <Card variant="bordered" className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                        <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                            <TrendingUpIcon className="w-10 h-10 text-accent"/>
                        </div>
                        <div className="text-center sm:text-left">
                            <p className="text-sm text-muted">Version</p>
                            <p className="font-medium text-md">{plan.version}</p>
                        </div>
                    </Card>
                </div>
                
                {/* Plan Notes */}
                <Card variant="bordered" className="mb-8">
                    <h2 className="font-semibold text-xl mb-3">Program Notes</h2>
                    <p className="text-muted text-sm leading-relaxed">{plan.overview.notes}</p>
                </Card>
                
                {/* Weekly Schedule */}
                <h2 className="font-semibold text-xl mb-6">Weekly Schedule</h2>
                <PlanDisplay weeklySchedule={plan.weeklySchedule}/>

                <Card className="mb-8" variant="bordered">
                    <h2 className="font-semibold text-xl mb-3">Progression Strategy</h2>
                    <p className="text-muted text-sm leading-relaxed">
                        {plan.progression}
                    </p>
                </Card>
            </div>
        </div>
    )
}