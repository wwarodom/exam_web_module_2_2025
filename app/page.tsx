import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex justify-center items-center h-screen">
      <Link href="/sports">
        <h1
          className="text-4xl font-extrabold text-shadow-lg border-4 p-20 rounded-2xl flex flex-col items-center justify-center gap-8">
          Sport Database
          <Image
            src="/sport.jpg"
            width={120}
            height={120}
            alt="sport"
            className="rounded-lg object-cover"
          />
        </h1>
      </Link>
    </div>
  )
}
