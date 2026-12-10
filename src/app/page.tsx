import { db } from '../../db'
import { users } from "../../db/schema"
import HomeRendering from './home.rendering'


export default async function Home() {
  // const allUsers = await db.select().from(users)
  

  return (
    <div className="flex flex-col flex-1 items-center justify-center gap-8 bg-[repeating-linear-gradient(45deg,#212226_0,#191a1f_2px,transparent_0,transparent_50%)] bg-size-[40px_40px]">
      <HomeRendering  />
    </div>
  );
}
