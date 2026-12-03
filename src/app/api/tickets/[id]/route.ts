import { NextResponse } from "next/server"
import { db } from "../../../../../db"
import { eq } from "drizzle-orm"
import { tickets } from "../../../../../db/schema"


export async function POST(req: Request, {params}: RouteContext<"/api/tickets/[id]">) {
    let data = await req.json()

    const param_id = await params 
    const id = Number(param_id.id)

    // console.log(data.status)
    // if (!data.status) return NextResponse.json({msg: "Error"})

    try {
        await db.update(tickets).set({status: data.status}).where(eq(tickets.id, id))
        // console.log(id)
        return NextResponse.json({msg: data.status, error: false})
    }
    catch (error) {
        console.log(error)
        return NextResponse.json({msg: error, error: true})
    }


    if (data.status == "open") return NextResponse.json({msg: "Issue is unresolved"})
    if (data.status == "in-progress") return NextResponse.json({msg: "Issue is being worked on"})
    if (data.status == "resolved") return NextResponse.json({msg: "Issue is resolved"})
}