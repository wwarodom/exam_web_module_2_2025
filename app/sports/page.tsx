import AddSportItem from "../components/AddSportItem"
import SportItem from "../components/SportItem"
import {URL} from "../../constants/type"

export default async function Page() {
   const res = await fetch(URL, {
       cache: 'no-store',
   })
   const sports = await res.json()
   return (
       <div className="mx-15">
           <h1 
            className="text-3xl font-extrabold text-shadow-lg my-8 w-fit">
                Sport Database
            </h1>
           <SportItem sports={sports} />
           <AddSportItem />
       </div>
   )
}
