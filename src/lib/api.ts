import type { UserProfile } from "../types";

// Use relative URLs for same-origin requests, or environment variable for different origins
const API_BASE_URL = import.meta.env.VITE_API_URL || 
  (typeof window !== 'undefined' ? `${window.location.origin}` : 'http://localhost:3001')

const BASE_URL = API_BASE_URL

async function post(path: string, body: object) {
    const res = await fetch(`${BASE_URL}/api${path}`, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    })
    if (!res.ok) {
        const errorData = await res.json().catch(() => ({ error: 'Request failed' }))
        throw new Error(errorData.error || 'Request failed')
    }
    return res.json()
}

async function get(path: string) {
    const res = await fetch(`${BASE_URL}/api${path}`)
    if (!res.ok) {
        const errorData = await res.json().catch(() => ({ error: 'Request failed' }))
        throw new Error(errorData.error || 'Request failed')
    }
    return res.json()
}

export const api = {
    saveProfile: (userId: string, profile: Omit<UserProfile, "userId" | 'updatedAt'>) => {
        return post('/profile', {
            userId,
            ...profile
        })
    },
    generatePlan: (userId: string) => {
        return post('/plan/generate', {
            userId
        })
    },
    GetCurrentPlan: (userId: string) => {
        return get(`/plan/current?userId=${userId}`)
    }
}