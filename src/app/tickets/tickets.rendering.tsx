"use client"

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Combobox,ComboboxContent,ComboboxEmpty,ComboboxInput,ComboboxItem, ComboboxList } from '@/components/ui/combobox'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Field, FieldGroup, FieldLabel, FieldSeparator } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'


type Errors = {
  title: string,
  content: string,
  user: string,
  category: string
}


export default function TicketsRendering({data, allUsers, allCategories}: any) {
  const [newTicketTitle, setNewTicketTitle] = useState("")
  const [newTicketDescription, setNewTicketDescription] = useState("")
  const [newTicketUser, setNewTicketUser] = useState("")
  const [newTicketCategory, setNewTicketCategory] = useState("")
  const [errors, setErrors] = useState<Errors>()
  const router = useRouter()
  
  
  const newTicket = async (e: any) => {
    e.preventDefault()
    
    const res = await fetch("/api/tickets/create", {
      method: "POST",
      body: JSON.stringify({title: newTicketTitle, description: newTicketDescription, user: newTicketUser, category: newTicketCategory})
    })
    
    const adata = await res.json()
    setErrors(adata)
    
    if (!adata.success) console.log("Failed")
    if (adata.success) {
      setNewTicketTitle("")
      setNewTicketDescription("")
      setNewTicketUser("")
      setNewTicketCategory("")

      router.refresh()
    }
  }


  return (
    <>
      <Card className="gap-8 w-full max-w-xl">

        <CardHeader>
          <CardTitle className="text-2xl text-center tracking-wide">Tickets</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-10">
          {data.map((index: any) => (
            <Card onClick={() => router.push("/tickets/" + index.id)} className="hover:cursor-pointer" key={index.id}>
              
              <CardHeader>
                <CardTitle className="text-xl tracking-wide">{index.title}</CardTitle>
                <CardDescription className="text-base">{"Status: " + index.status}</CardDescription>
              </CardHeader>
              
              <CardContent>
                <p className="text-lg">{index.description}</p>
              </CardContent>

              <CardFooter>
                <CardDescription className="text-base">{"Created: " + index.createdAt.toLocaleDateString("en-GB") + " @" + index.createdAt.toLocaleTimeString("en-GB") + " by: " + index.user.name}</CardDescription>
              </CardFooter>

            </Card>
          ))}
        </CardContent>

        <CardFooter className="flex flex-row justify-between text-base">

          <CardDescription className="text-base">{"Didn't find your issue? Create a ticket for it ->"}</CardDescription>

            <Dialog>
              <DialogTrigger render={<Button className="text-base">Create ticket</Button>} />

              <DialogContent>
                <form onSubmit={newTicket} className="">

                  <DialogHeader>
                    <DialogTitle className="text-xl">Create ticket</DialogTitle>
                    <DialogDescription>Please look through the ticket list if someone else had the same issue.</DialogDescription>
                  </DialogHeader>

                  <FieldGroup className="mb-5">

                    <Field data-invalid={!!errors?.title}>
                      <FieldLabel htmlFor="dialog.title.input" className="text-lg">Ticket title</FieldLabel>
                      <Input 
                        id="dialog.title.input" 
                        placeholder="e.g. my pc won't turn on" 
                        className="text-base"
                        onChange={(e) => setNewTicketTitle(e.target.value)}
                        value={newTicketTitle}
                        aria-invalid={!!errors?.title}
                      />
                    </Field>

                    <Field data-invalid={!!errors?.content}>
                      <FieldLabel htmlFor="dialog.description.input" className="text-lg">Describe the issue</FieldLabel>
                      <Textarea 
                        id="dialog.description.input" 
                        placeholder="What happened? What's wrong?" 
                        className="text-base"
                        onChange={(e) => setNewTicketDescription(e.target.value)}
                        value={newTicketDescription}
                        aria-invalid={!!errors?.content}
                      />
                    </Field>

                    <Field data-invalid={!!errors?.user}>
                      <Combobox items={allUsers}>

                        <FieldLabel htmlFor="combobox.users.input" className="text-lg">User</FieldLabel>
                        <ComboboxInput id="combobox.users.input" placeholder="Who's having this issue?" onChange={(e) => setNewTicketUser(e.target.value)} value={newTicketUser} aria-invalid={!!errors?.user} />

                        <ComboboxContent>
                          <ComboboxEmpty>???</ComboboxEmpty>
                          <ComboboxList>
                            {(item) => (<ComboboxItem className="text-base" key={item.id} onClick={() => setNewTicketUser(item.id.toString())} value={item.id}>{item.name + " - " + item.id}</ComboboxItem>)}
                          </ComboboxList>
                        </ComboboxContent>

                      </Combobox>
                    </Field>

                    <Field data-invalid={!!errors?.category}>
                      <Combobox items={allCategories}>

                        <FieldLabel htmlFor="combobox.categories.input" className="text-lg">Category</FieldLabel>
                        <ComboboxInput id="combobox.categories.input" placeholder="Who's having this issue?" onChange={(e) => setNewTicketCategory(e.target.value)} value={newTicketCategory} aria-invalid={!!errors?.category} />

                        <ComboboxContent>
                          <ComboboxEmpty>???</ComboboxEmpty>
                          <ComboboxList>
                            {(item) => (<ComboboxItem className="text-base" key={item.id} onClick={() => setNewTicketCategory(item.id.toString())} value={item.id}>{item.name + " - " + item.id}</ComboboxItem>)}
                          </ComboboxList>
                        </ComboboxContent>

                      </Combobox>
                    </Field>

                  </FieldGroup>

                  <DialogFooter>
                    <Button type="submit" className="w-full text-lg">Create ticket</Button>
                  </DialogFooter>

                </form>
              </DialogContent>

            </Dialog>

        </CardFooter>

      </Card>
    </>
  )
}