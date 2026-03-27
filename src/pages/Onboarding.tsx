import { RedirectToSignIn, SignedIn } from "@neondatabase/neon-js/auth/react"
import { useAuth } from "../context/AuthContext"
import { Card } from "../components/ui/card"
import { Select } from "../components/ui/select"
import { useState } from "react"
import { Textarea } from "../components/ui/text-area"
import { Button } from "../components/ui/button"
import { ArrowRight, Loader2Icon, Dumbbell } from "lucide-react"
import type { UserProfile } from "../types"
import { useNavigate } from "react-router-dom"

const GoalOptions=[
    {value:'bulk',label:'Build Muscle (Bulk)'},
    {value:'cut',label:'Loose Fat (Cut)'},
    {value:'recomp',label:'Body Recomposition'},
    {value:'strength',label:'Build Strength'},
    {value:'endurance',label:'Improve Endurance'}
]
const Experience=[
    {value:'beginner',label:'Beginner (0-1 year)'},
    {value:'intermediate',label:'Intermediate (1-4 years)'},
    {value:'professional',label:'Professional (4+ years)'},
]
const days=[
    {value:'2',label:'2 days a week'},
    {value:'3',label:'3 days a week'},
    {value:'4',label:'4 days a week'},
    {value:'5',label:'5 days a week'},
    {value:'6',label:'6 days a week'},
]
const session=[
    {value:'30',label:'30 minutes'},
    {value:'45',label:'45 minutes'},
    {value:'60',label:'60 minutes'},
    {value:'90',label:'90 minutes'},
    {value:'120',label:'120 minutes'},
]
const equipmentOptions=[
    {value:'full_gym',label:'Full Gym Access'},
    {value:'home',label:'Home Gym'},
    {value:'dumbbells',label:'Dumbbells only'},
    {value:'nothing',label:'No equipments-Yoga and Deep Meditation'},
]
const splitOptions = [
  { value: "full_body", label: "Full Body" },
  { value: "upper_lower", label: "Upper/Lower Split" },
  { value: "ppl", label: "Push/Pull/Legs" },
  { value: "custom", label: "Let AI Decide" },
];
export default function Onboarding(){
    const {user,saveProfile,generateplan}=useAuth()
    const [isGenerating,SetGenerating]=useState<boolean>(false)
    const navigate=useNavigate()
    const [error,seterror]=useState("")

    if(!user){
        return <RedirectToSignIn/>
    }
    const [formData, setFormData] = useState({
        goal: "bulk",
        experience: "intermediate",
        daysPerWeek: "4",
        sessionLength: "60",
        equipment: "full_gym",
        injuries: "",
        preferredSplit: "upper_lower",
    });
    function UpdateTheForm(field:string,value:string){
        setFormData((prev)=>({
            ...prev,[field]:value
        }))
    }
    async function handleSubmit(e:React.SubmitEvent){
        e.preventDefault()
        const profile:Omit<UserProfile,"userId"|'updatedAt'>={
            goal:formData.goal as UserProfile['goal'],
            experience:formData.experience as UserProfile['experience'],
            daysPerWeek:parseInt(formData.daysPerWeek),
            sessionLength:parseInt(formData.sessionLength),
            equipment:formData.equipment as UserProfile['equipment'],
            injuries:formData.injuries||undefined,
            preferredSplit:formData.preferredSplit as UserProfile['preferredSplit']
        }
        try {
            await saveProfile(profile)
            SetGenerating(true)
            await generateplan()
            navigate("/profile")
        } catch (err) {
            seterror(err instanceof Error?err.message:'Failed to save profile')
        }finally{
            SetGenerating(false)
        }
    }
    return(
        <SignedIn>
            <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mx-auto">
                    {/* Questionnaire */}
                    {!isGenerating ? (
                        <Card variant="bordered" className="space-y-6 sm:space-y-8">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                                        <Dumbbell className="w-6 h-6 text-accent" />
                                    </div>
                                    <div>
                                        <h1 className="text-2xl sm:text-3xl font-bold">Build Your Plan</h1>
                                        <p className="text-muted text-sm mt-1">Answer a few questions to get started</p>
                                    </div>
                                </div>
                            </div>
                            
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                {/* Primary Goal */}
                                <div>
                                    <Select id="goal" 
                                        label="What is your primary goal?" 
                                        options={GoalOptions} 
                                        value={formData.goal} 
                                        onChange={(e)=>UpdateTheForm('goal',e.target.value)}
                                    />
                                </div>

                                {/* Experience Level */}
                                <div>
                                    <Select id='experience' 
                                        label="What is your experience level?" 
                                        options={Experience} 
                                        value={formData.experience} 
                                        onChange={(e)=>UpdateTheForm('experience',e.target.value)}
                                    />
                                </div>

                                {/* Training Frequency and Duration */}
                                <div>
                                    <p className="text-sm font-semibold text-foreground mb-4">Training Schedule</p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <Select id='daysPerWeek' 
                                            label="Days per week" 
                                            options={days} 
                                            value={formData.daysPerWeek} 
                                            onChange={(e)=>UpdateTheForm('daysPerWeek',e.target.value)}
                                        />
                                        <Select id='sessionLength' 
                                            label="Session duration" 
                                            options={session} 
                                            value={formData.sessionLength} 
                                            onChange={(e)=>UpdateTheForm('sessionLength',e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Equipment */}
                                <div>
                                    <Select id='equipment' 
                                            label="Available equipment" 
                                            options={equipmentOptions} 
                                            value={formData.equipment} 
                                            onChange={(e)=>UpdateTheForm('equipment',e.target.value)}
                                    />
                                </div>

                                {/* Training Split */}
                                <div>
                                    <Select id='preferredSplit' 
                                            label="Preferred training split" 
                                            options={splitOptions} 
                                            value={formData.preferredSplit} 
                                            onChange={(e)=>UpdateTheForm('preferredSplit',e.target.value)}
                                    />
                                </div>

                                {/* Injuries */}
                                <div>
                                    <Textarea
                                        id='injuries'
                                        label="Any injuries or limitations? (optional)"
                                        placeholder="E.g. lower back issues, shoulder pain, etc."
                                        rows={3}
                                        value={formData.injuries}
                                        onChange={(e)=>UpdateTheForm('injuries',e.target.value)}
                                    />
                                </div>

                                {/* Error Message */}
                                {error && (
                                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                                        <p className="text-sm text-red-400 font-medium">{error}</p>
                                    </div>
                                )}

                                {/* Submit Button */}
                                <Button className="w-full gap-2" size="lg" type="submit">
                                    Generate My Plan <ArrowRight className="h-5 w-5"/>
                                </Button>
                            </form>
                        </Card>
                    ) : (
                        <Card className="text-center py-16 sm:py-20" variant="bordered">
                            <div className="space-y-4">
                                <div className="flex justify-center">
                                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center animate-pulse">
                                        <Loader2Icon className="w-8 h-8 text-accent animate-spin" />
                                    </div>
                                </div>
                                <div>
                                    <h2 className="text-2xl sm:text-3xl font-bold mb-2">Creating your plan</h2>
                                    <p className="text-muted text-sm sm:text-base">AI is building your personalized training program...</p>
                                </div>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </SignedIn>
    )
}