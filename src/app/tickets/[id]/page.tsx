import { asc, eq } from "drizzle-orm"
import { db } from "../../../../db"
import { comments, tickets } from "../../../../db/schema"
import TicketIdRendering from "./ticket_id.rendering"
import TicketComments from "./ticket_id.comments"
import { notFound } from "next/navigation"


export default async function SpecificTicket({params}: {params: Promise<{id: string}>}) {
  const { id } = await params
  const ticket_id = Number(id)
  if (ticket_id < 0) notFound()
  let ticket
  let ticket_comments


  try {
    ticket = await db.query.tickets.findFirst({
      with: {
        user: true,
        categories: true,
      },
      where: eq(tickets.id, ticket_id),
    })
  }
  catch (error) {
    console.log("Issues?")
    console.log(error)
  }
  
  
  try {
    ticket_comments = await db.query.comments.findMany({
      orderBy: asc(comments.createdAt),
      where: eq(comments.ticketId, ticket_id)
    })
  }
  catch (error) {
    console.log("Issues?")
    console.log(error)
  }


  if (ticket == undefined) ticket = { error: true }
  if (ticket_comments == undefined) ticket_comments = { error: true}


  return (
    <div className="flex flex-col flex-1 items-center w-full bg-[repeating-linear-gradient(45deg,#212226_0,#191a1f_2px,transparent_0,transparent_50%)] bg-size-[40px_40px]">

      <div className="flex flex-col gap-5 items-center w-full max-w-xl pt-5">
        <TicketIdRendering data={ticket} />
        <TicketComments data={ticket_comments} ticketId={ticket_id} />
      </div>

    </div>
  )
}
