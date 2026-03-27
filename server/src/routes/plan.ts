import { Router,type Request,type Response } from "express";
import { prisma } from "../lib/prisma";
import { GenerationTrainingPlan } from "../lib/ai";
export const planRouter=Router()
planRouter.post('/generate',async(req:Request,res:Response)=>{
    try {
        const {userId}=req.body
        if(!userId){
            return res.status(400).json({error:'User ID not valid'})
        }
        const profile=await prisma.user_profile.findUnique({
            where:{
                user_id:userId
            }
        })
        if(!profile){
            return res.status(400).json({error:'No User with userId found'})
        }
        // GET THE PLAN
        const latestPlan=await prisma.training_plans.findFirst({
            where:{
                user_id:userId
            },
            orderBy:{created_at:'desc'},
            select:{version:true}
        })
        const nextVersion=latestPlan?latestPlan.version+1:1
        // AI generate (TODO)
        let planJson;
        try {
            planJson=await GenerationTrainingPlan(profile)
        } catch (error) {
            console.log("AI generation failed",error)
            return res.status(500).json({
                error:"Failed to generate Plan",
                details:error instanceof Error?error.message:'Failed to create plan for user,try again'
            })
        }
        const planText=JSON.stringify(planJson,null,2)
        const createPlan=await prisma.training_plans.create({
            data:{
                user_id:userId,
                plan_json:planJson as any,
                plan_text:planText,
                version:nextVersion
            }
        })
        res.json({
            id:createPlan.id,
            version:createPlan.version,
            createdAt:createPlan.created_at
        })
    } catch (error) {
        console.log("Error creating plan",error)
        res.status(500).json({error:'Failed to create plan'})
    }
})

planRouter.get("/current",async(req:Request,res:Response)=>{
    try {
        const userId=req.query.userId as string
        if(!userId){
            return res.status(400).json({error:'User ID is required'})
        }
        const plan=await prisma.training_plans.findFirst({
            where:{user_id:userId},
            orderBy:{created_at:'desc'}
        })
        if(!plan){
            return res.status(400).json({error:'No Plan Found'})
        }
        res.json({
            id:plan.id,
            userId:plan.user_id,
            planJson:plan.plan_json,
            planText:plan.plan_text,
            version:plan.version,
            createdAt:plan.created_at
        })
    } catch (error) {
        console.log("Error fetching Plan",error)
        return res.status(500).json({error:'Failed to fetch plan'})
    }
})