'use client'

import { useActionState } from "react"
import { addSport } from "../actions/sportAction"

export default function SportForm() {
    const initState = {
        errors: {
            name: { errors: [] },
            players: {
                errors: [],
                properties: {
                    max: {
                        errors: []
                    },
                    min: {
                        errors: []
                    }
                }
            }
        }
    }

    const [state, action] = useActionState(addSport, initState)
    console.log("State: ", state?.errors)

    return (
        <div>
            <hr className="mt-10" />
            {/* CREATE */}
            <form
                action={action}>
                <div className="flex flex-col w-96">
                    <h1 className="text-xl font-bold mt-8">Add New Sport profile</h1>
                    <input
                        className="border p-2 my-2 rounded-md"
                        name="name" placeholder="name" required />
                    {
                        state?.errors && <span className="text-sm text-red-600">
                            {state.errors.name?.errors[0]}
                        </span>
                    }
                    <input
                        className="border p-2 my-2 rounded-md"
                        name="player_min" placeholder="player_min"
                        type="number" required />
                    {
                        state?.errors && <span className="text-sm text-red-600">
                            {state.errors.players?.properties?.min?.errors[0]}
                        </span>
                    }
                    <input
                        className="border p-2 my-2 rounded-md"
                        name="player_max" placeholder="player_min"
                        type="number" required />
                    {
                        state?.errors && <span className="text-sm text-red-600">
                            {state.errors.players?.properties?.max?.errors[0]}
                        </span>
                    }
                </div>

                <div className="flex flex-col w-96">
                    <h2 className="font-bold">Equipment:</h2>
                    <input
                        className="border p-2 my-2 rounded-md"
                        name="equipment1" placeholder="equipment1"
                        type="text" />
                    <input
                        className="border p-2 my-2 rounded-md"
                        name="equipment2" placeholder="equipment2"
                        type="text" />
                    <input
                        className="border p-2 my-2 rounded-md"
                        name="equipment3" placeholder="equipment3"
                        type="text" />
                    <input
                        className="border p-2 my-2 rounded-md"
                        name="equipment4" placeholder="equipment4"
                        type="text" />
                </div>

                <button
                    className="border p-2 my-2 rounded-xl bg-amber-800 text-white"
                >
                    Add
                </button>
            </form>

        </div >
    )
}

