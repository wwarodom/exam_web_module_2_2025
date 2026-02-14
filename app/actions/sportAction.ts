'use server'
import { revalidatePath } from "next/cache"
import { z } from "zod";
import {URL} from '../../constants/type'

const sportSchema = z.object({
    name: z.string().min(3).max(10),
    players: z.object({
        min: z.number().min(0).max(10),
        max: z.number().min(0).max(10),
    }),
    equipments: z.array(z.string().min(3)).optional(),
});

export async function addSport(prevState: unknown, formData: FormData) {
    const sports = {
        name: formData.get('name') as string,
        players: {
            min: Number(formData.get('player_min')),
            max: Number(formData.get('player_max'))
        },
        equipments: [1, 2, 3, 4]
            .map(i => formData.get(`equipment${i}`) as string)
            .filter(e => e && e.trim() !== ""),
    }
    console.log("Sports: ", sports)

    const result = sportSchema.safeParse(sports); 

    if ( !result.success) {
        console.log("Validation failed", z.treeifyError(result.error).properties)
         return {
            errors: z.treeifyError(result.error).properties, 
        }
    }

    await fetch(URL, {
        method: 'POST',
        body: JSON.stringify(sports),
        headers: { 'Content-Type': 'application/json' },
    })
    revalidatePath('/sports')
}



export async function deleteSport(id: string) {
    await fetch(`${URL}/${id}`, {
        method: 'DELETE',
    })
    revalidatePath('/sports')
}