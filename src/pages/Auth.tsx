import { AuthView } from "@neondatabase/neon-js/auth/react";
import { useParams } from "react-router-dom";
import { Card } from "../components/ui/card";

export default function Auth(){
    const {pathname}=useParams()
    return(
        <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4 sm:px-6">
            <Card variant="bordered" className="w-full max-w-md">
                <AuthView pathname={pathname}/>
            </Card>
        </div>
    )
} 