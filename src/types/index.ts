export interface User{
    id:string
    email:string
    createdAt:string
}
export interface UserProfile{
    userId:string,
    goal: "bulk"|"cut" |"recomp"|"strength"|"endurance",
    experience: "intermediate"|"beginner" |"professional",
    daysPerWeek: number,
    sessionLength: number,
    equipment: "full_gym"|"home"|"dumbbells"|"no equipment",
    injuries?:string,
    preferredSplit: "upper_lower"|"full_body"|"custom"|"ppl",
    updatedAt:string
}
export interface PlanOverview {
    goal: string;
    frequency: string;
    split: string;
    notes: string;
}
export interface DaySchedule {
    day: string;
    focus: string;
    exercises: Exercise[];
}
export interface Exercise {
    name: string;
    sets: number;
    reps: string;
    rest: string;
    rpe: number;
    notes?: string;
    alternatives?: string[];
}
export interface TrainingPlan {
    id: string;
    userId: string;
    overview: PlanOverview;
    weeklySchedule: DaySchedule[];
    progression: string;
    version: number;
    createdAt: string;
}