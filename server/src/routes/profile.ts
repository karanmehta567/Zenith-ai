import { Router,type Request,type Response } from "express";
import { prisma } from "../lib/prisma";

export const profileRouter=Router()
profileRouter.post('/',async(req:Request,res:Response)=>{
    try {
        const {userId,...profileData}=req.body
        if(!userId){
            return res.status(400).json({error:'User-ID is not defined'})
        }
        const {
            goal,
            experience,
            daysPerWeek,
            sessionLength,
            equipment,
            injuries,
            preferredSplit,
        }=profileData
        if(!goal || !experience || !daysPerWeek || !sessionLength || !equipment || !preferredSplit){
            return res.status(401).json({error:'Missing Some fields'})
        }
        await prisma.user_profile.upsert({
            where:{user_id:userId},
            update:{
                goal,
                experience,
                days_per_week:daysPerWeek,
                session_length:sessionLength,
                equipment,
                preferred_split:preferredSplit,
                injuries:injuries||null,
                updated_at:new Date()
            },
            create:{
                user_id:userId,
                goal,
                experience,
                days_per_week:daysPerWeek,
                session_length:sessionLength,
                equipment,
                preferred_split:preferredSplit,
                injuries:injuries||null,
            }
        })
        res.status(200).json({success:true})
    } catch (error) {
        console.log("Error saving profile",error)
        res.status(500).json({error:'Failed to save profile'})
    }
})