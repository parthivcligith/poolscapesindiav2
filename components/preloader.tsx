"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="mb-8">
          <Image
            src="/images/logo.png"
            alt="Poolscapes India"
            width={300}
            height={80}
            className="animate-pulse [animation-duration:0.6s]"
            priority
          />
        </div>

        <div className="mx-auto h-8 w-8 animate-spin [animation-duration:0.5s] rounded-full border-2 border-primary border-t-transparent"></div>
      </div>
    </div>
  )
}
