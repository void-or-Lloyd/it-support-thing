"use client"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { notFound, useRouter } from "next/navigation"
import { useState } from "react"


export default function TicketComments({data, ticketId}: any) {
  const [comment, setComment] = useState("")
  const [emptyInputError, setEmptyInputError] = useState(false)
  const router = useRouter()

  if (data.error) notFound()

  const post_comment = async (e: any) => {
    e.preventDefault()
    if (comment === "") {
      console.log("error")
      setEmptyInputError(true)
      return
    }

    const res = await fetch("../api/tickets/" + ticketId + "/comments", {
      method: "POST",
      body: JSON.stringify({comment: comment})
    })

    const adata = await res.json()
    if (adata.error) return alert(adata.msg)
    console.log(adata.msg)  

    setComment("")
    router.refresh()
  }


  return (
    <>
      <Card className="w-full">

        <CardHeader>
          <CardTitle>Comments</CardTitle>
        </CardHeader>

        <CardContent>
          <FieldGroup className="pb-3">

            <Field data-invalid={emptyInputError}>
              <form onSubmit={post_comment}>

                <ButtonGroup className="w-full">
                  <Input 
                    aria-invalid={emptyInputError}
                    className="text-lg"
                    onChange={(e) => setComment(e.target.value)} 
                    placeholder="Can't be empty"
                    value={comment} 
                  />
                  <Button type="submit" variant="outline">Post</Button>
                </ButtonGroup>

              </form>
            </Field>

            <FieldSeparator />

            <Field className="flex flex-col gap-5">
              {data.length ? 
                data.map((index: any) => (

                  <Card key={index.id}>

                    <CardHeader>
                      <CardTitle className="text-sm">{index.content}</CardTitle>
                    </CardHeader>

                    <CardFooter className="p-2">
                      <CardDescription>{
                        "Created: " + 
                        index.createdAt.toLocaleDateString("en-GB") + 
                        " @" + 
                        index.createdAt.toLocaleTimeString("en-GB")
                      }</CardDescription>
                    </CardFooter>

                  </Card>
                )):
                <Card className="w-full">

                  <CardHeader>
                    <CardDescription className="text-center text-lg">No comments, yet.</CardDescription>
                  </CardHeader>

                </Card>
              }
            </Field>

          </FieldGroup>
        </CardContent>

      </Card>
    </>  
  )
}
