import { revalidatePath } from "next/cache"
import { db } from "../../../../../db"
import { tickets } from "../../../../../db/schema"
import { NextRequest, NextResponse } from "next/server"


export async function POST(req: NextRequest) {
    let data = await req.json()

    let hasErrors = false
    let errors: {
        title?: string,
        content?: string,
        user?: string, 
        category?: string 
    } = {}


    if (!data.title) { errors.title = "Missing title", hasErrors = true }
    if (!data.description) { errors.content = "Missing content", hasErrors = true }
    if (!data.user) { errors.user = "Missing user", hasErrors = true }
    if (!data.category) { errors.category = "Missing category", hasErrors = true }
    
    if (hasErrors) return NextResponse.json(errors)

    try {
        await db.insert(tickets).values({
            title: data.title as string,
            description: data.description as string,
            userId: Number(data.user),
            categoryId: Number(data.category)
        })
        revalidatePath("/tickets")
        return NextResponse.json({msg: "Ticket created", success: true})
    }
    catch (errors) {
        console.log(errors)
        return NextResponse.json({error: "Something went wrong"})
    }
}