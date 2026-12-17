import { comments } from "../../../../../../db/schema"
import { db } from "../../../../../../db"
import { NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"


export async function POST(req: NextRequest, {params}: RouteContext <"/api/tickets/[id]/comments">) {
    let data = await req.json()
    if (!data) return NextResponse.json({msg: "How... How did you send no data? Please teach me your ways."})
    if (data.comment === "") return NextResponse.json({msg: "How... How did you send no data? Please, teach me your ways."})


    const param_ticket_id = await params 
    const newCommentId = Number(param_ticket_id.id)
    if (!newCommentId) return NextResponse.json({msg: "How the f... Can you not?", error: true})

    try {
        const newComment = await db.insert(comments).values({ content: data.comment, ticketId: newCommentId } )
        revalidatePath("/tickets/[id]")
        return NextResponse.json({msg: "Success", error: false})
    }
    catch (error) {
        console.log(error)
        return NextResponse.json({msg: "Something went wrong. Try Again?", error: true})
    }

}