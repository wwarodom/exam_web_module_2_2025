'use client'

import Image from 'next/image'
import { deleteSport } from '../actions/sportAction'

type SportType = {
    id: string
    name: string
    players: {
        min: number
        max: number
    }
    equipments: string[]
}

export default function SportItem({ sports }: { sports: SportType[] }) {
    return (
        <ul className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sports && sports?.map((s) => (
                <li
                    key={s.id}
                    className="flex gap-4 rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md max-w-[25em]"
                >
                    {/* Image */}
                    <div className="shrink-0">
                        <Image
                            src="/sport.jpg"
                            loading="eager"
                            width={120}
                            height={120}
                            alt="sport"
                            className="rounded-lg object-cover"
                        />
                    </div>

                    {/* Info */}
                    <div className="flex flex-1 flex-col gap-2 relative">
                        <div className="text-lg font-semibold">
                            {s.name}
                            <span className="ml-2 text-sm text-gray-500">({s.id})</span>
                        </div>

                        <div className="text-sm text-gray-600">
                            Players: <span className="font-medium">{s.players.min}</span> –{' '}
                            <span className="font-medium">{s.players.max}</span>
                        </div>

                        {/* Equipments */}
                        <div>
                            <div className="mb-1 text-sm font-medium text-gray-700">
                                Equipments
                            </div>
                            <div className="flex flex-wrap gap-1">
                                {s.equipments?.map((item, idx) => (
                                    <span
                                        key={idx}
                                        className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-700"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>

                        </div>
                        <div className='absolute top-0 right-0'>
                            <button className='border px-2 rounded-xl text-white bg-amber-800 font-bold'
                                onClick={() => deleteSport(s.id)}
                                >
                                X
                            </button>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    )
}
