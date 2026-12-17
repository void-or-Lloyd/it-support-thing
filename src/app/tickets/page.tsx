import { db } from '../../../db'
import { users, categories, tickets } from "../../../db/schema" 
import { asc } from 'drizzle-orm'
import TicketsRendering from './tickets.rendering'

export const dynamic = "force-dynamic";



export default async function Tickets() {
  const allUsers = await db.select().from(users)
  const allCategories = await db.select().from(categories)

  const adata = await db.query.tickets.findMany({
    orderBy: asc(tickets.createdAt),
    with: {
      user: true,
      categories: true
    }
  })


  return (
    <div className="flex flex-col flex-1 items-center justify-center pt-0.5 pb-0.5 bg-[repeating-linear-gradient(45deg,#212226_0,#191a1f_2px,transparent_0,transparent_50%)] bg-size-[40px_40px]">
      <TicketsRendering data={adata} allUsers={allUsers} allCategories={allCategories} />
    </div>
  )
}
