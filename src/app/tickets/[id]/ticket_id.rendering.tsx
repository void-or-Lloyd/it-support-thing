"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@/components/ui/field"
import { notFound } from "next/navigation"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"


export default function TicketIdRendering({data}: any) {
  const [status, setStatus] = useState(data.status)
  const [refresh, setRefresh] = useState(0)
  const router = useRouter()


  useEffect(() => {
    // console.log(status)
    const fetcher = async () => {
      const res = await fetch("../api/tickets/" + data.id, {
        method: "POST",
        body: JSON.stringify({status: status})
      })

      const adata = await res.json()

      if (adata.error) return alert("Uhm... Something went wrong. Try again?")
      
      console.log(adata)
      router.refresh()
    }

    fetcher()
  }, [status])


  if (data.error) notFound()

  // function test(testValue: string) {
  //   console.log(testValue)
  // }


  return (
    <>
      <Button onClick={() => router.push("/tickets")} className="w-full text-lg" variant="default">{"<- Back to ticket list"}</Button>
      <Card className="flex flex-row w-full pt-0">
        
        <div className="flex flex-col gap-4 w-full p-0 pt-4 pb-4">

          <CardHeader>
            <CardTitle className="text-2xl">{data.title}</CardTitle>

            <div className="flex flex-row justify-between">
              <CardDescription className="text-lg">{"Status: " + data.status}</CardDescription>
              <>
                <Popover>
                  <PopoverTrigger render={<Button className="text-muted-foreground" variant="ghost">Edit</Button>}></PopoverTrigger>
                  
                  <PopoverContent>
                    <RadioGroup value={status} onChange={(e) => setStatus(e.target.value)} >

                      <FieldLabel  className="hover:cursor-pointer" htmlFor="issue_open">
                        <Field orientation="horizontal">
                          
                          <FieldContent>
                            <FieldTitle>Open</FieldTitle>
                            <FieldDescription>Issue waiting to be worked on.</FieldDescription>
                          </FieldContent>                          

                          <RadioGroupItem value="open" id="issue_open" />

                        </Field>
                      </FieldLabel>


                      <FieldLabel className="hover:cursor-pointer" htmlFor="issue_in-progress">
                        <Field orientation="horizontal">

                          <FieldContent>
                            <FieldTitle>In-Progress</FieldTitle>
                            <FieldDescription>Issue is being worked on.</FieldDescription>
                          </FieldContent>

                          <RadioGroupItem value="in-progress" id="issue_in-progress" />

                        </Field>
                      </FieldLabel>


                      <FieldLabel className="hover:cursor-pointer" htmlFor="issue_resolved">
                        <Field orientation="horizontal">

                          <FieldContent>
                            <FieldTitle>Resolved</FieldTitle>
                            <FieldDescription>Issue has been fixed/resolved.</FieldDescription>
                          </FieldContent>

                          <RadioGroupItem value="resolved" id="issue_resolved" />

                        </Field>
                      </FieldLabel>

                    </RadioGroup>
                  </PopoverContent>
                
                </Popover>
              </>
            </div>

            <CardDescription className="text-lg">{"Category: " + data.categories.name}</CardDescription>
          </CardHeader>

          <Separator />

          <CardContent className="flex flex-row w-full">
            <p className="text-xl">{data.description}</p>
          </CardContent>

        </div>
      
        <CardFooter className="flex flex-col gap-3 rounded-none rounded-l-sm rounded-r-xl">
          <CardDescription className="text-lg text-center">Issue posted by: </CardDescription>

          <div>
            <p className="text-2xl text-center">{data.user.name}</p>
            <p className="text-xl text-center text-muted-foreground">{data.user.email}</p>
          </div>
 
          <div>        
            <p className="text-lg text-center text-muted-foreground">{data.createdAt.toLocaleDateString("en-GB")}</p>   
            <p className="text-lg text-center text-muted-foreground">{data.createdAt.toLocaleTimeString("en-GB")}</p> 
          </div>

        </CardFooter>

      </Card>
    </>
  )
}


// data types

// {
//   id: number,
//   title: string,
//   description: string, 
//   status: string,
//   userId: number,
//   categoryId: number, 
//   createdAt: Date,
//   users: {
//     id: number,
//     name: string,
//     email: string
//   },
//   categories: {
//     id: number,
//     name: string
//   } | undefined
// }



// Not found return

// return (
  //   <div className="w-full">
  //     <Card className="w-full">
  
  //       <CardHeader>
  //         <CardTitle className="text-3xl text-center text-red-600">Failure to load</CardTitle>
  //         <CardDescription className="text-center">Hmm, well that's an issue. Try reloading.</CardDescription>
  //         <CardDescription className="text-center">Didn't work?</CardDescription>
  //         <CardDescription className="text-center">Either wait, try again later, or report the issue.</CardDescription>
  //         <CardDescription className="text-center">Wait...but this is the support page...</CardDescription>
  //       </CardHeader>
    
//     </Card>
//   </div>
// )