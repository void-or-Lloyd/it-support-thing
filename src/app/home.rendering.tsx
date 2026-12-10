"use client"

import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import React from 'react'
import { useRouter } from 'next/navigation'




export default function HomeRendering() {
  const router = useRouter()


  return (
    <>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-3xl tracking-wide">Support</CardTitle>
          <CardDescription className="text-base">Welcome to the support page. Have a look at the currently existing tickets to see if someone else has the same issue. If you don't find your issue create a ticket for it.</CardDescription>
        </CardHeader>
        
        <CardFooter>
          <Button onClick={() => router.push("/tickets")} className="w-full text-base">To tickets page</Button>
        </CardFooter>
      </Card>
    </>
  )
}