import { api } from "../lib/api";
import { authClient } from "../lib/auth";
import type { TrainingPlan, User, UserProfile } from "../types";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

interface AuthContextType{
    user:User|null
    plan:TrainingPlan | null
    isLoading:boolean
    saveProfile:(profile:Omit<UserProfile,'userId'|'updatedAt'>)=>Promise<void>
    generateplan:()=>Promise<void>
    refreshData:()=>Promise<void>
}
const AuthContext=createContext<AuthContextType|null>(null)

export default function AuthProvider({children}:{children:ReactNode}){
    const [NeonUser,SetNeonUser]=useState<any>(null)
    const [plan,setPlan]=useState<TrainingPlan|null>(null)
    const isRefreshingRef=useRef(false)
    const [isLoading,setloading]=useState(true)

    useEffect(()=>{
        async function loadUser(){
            try {
                const result=await authClient.getSession()
                if(result && result.data?.user){
                    SetNeonUser(result.data.user)
                }else{
                    SetNeonUser(null)
                }
            } catch (error) {
                SetNeonUser(null)
            }finally{
                setloading(false)
            }
        }
        loadUser()
    },[])
    useEffect(()=>{
        if(!isLoading){
            if(NeonUser?.id){
                refreshData()
            }else{
                setPlan(null)
            }
            setloading(false)
        }
    },[NeonUser?.id,isLoading])
    // memoize a particular function(for ex Get Plan func)
    const refreshData=useCallback(async()=>{
        if(!NeonUser||isRefreshingRef.current){
            return
        }
        isRefreshingRef.current=true
        try {
            // fetch profile

            // get current plan
            const planData=await api.GetCurrentPlan(NeonUser.id).catch(()=>null)
            if(planData){
                setPlan({
                    id: planData.id,
                    userId: planData.userId,
                    overview: planData.planJson.overview,
                    weeklySchedule: planData.planJson.weeklySchedule,
                    progression: planData.planJson.progression,
                    version: planData.version,
                    createdAt: planData.createdAt,
                })
            }
        } catch (error) {
            console.log("Error refreshing data",error)
        }finally{
            isRefreshingRef.current=false
        }
    },[NeonUser?.id])

    async function saveProfile(profileData:Omit<UserProfile,'userId'|'updatedAt'>){
        if(!NeonUser){
            throw new Error("User must be authenticated")
        }
        await api.saveProfile(NeonUser.id,profileData)
        await refreshData()
    }

    async function generateplan(){
        if(!NeonUser){
            throw new Error("User must be authenticated to generate plan")
        }
        await api.generatePlan(NeonUser.id)
        await refreshData()
    }
    return <AuthContext.Provider value={{user:NeonUser,plan,isLoading,saveProfile,generateplan,refreshData}}>
        {children}
    </AuthContext.Provider>
}

export function useAuth(){
    const context=useContext(AuthContext)
    if(!context){
        throw new Error("useAuth must be placed inside provider")
    }
    return context;
}