import { STYLE } from "@/constants/type";
import { getSession } from "@/utils/loginUser";
import Link from "next/link";

type SessionType = {
    id: string
    email: string
    name: string
} | null

export default async function LogIn() {
    let session: SessionType;
    try {
        session = await getSession() as SessionType
        console.log("Session: ", session)
    }
    catch (e) {
        console.log("Error: ", e)
        session = null
    }
    return (<>
        {(session !== null) ?
            <span className="py-3 px-2 m-2 border rounded shadow">
                User ID: {session?.name}
            </span> :
            <Link className={STYLE} href="/sports/login">
                Login
            </Link>
        }
    </>)
}