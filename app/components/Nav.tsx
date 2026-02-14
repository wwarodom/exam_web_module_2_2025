import Link from "next/link";
import Logout from "./Logout";
import Login from "./Login";

const STYLE = 'm-2 p-2'

export default function Nav() {
    return (
        <nav className="mx-16 px-4 py-2 flex justify-between items-center text-lg font-bold border rounded min-w-[500px]">
            <div>
                <Link className={STYLE} href="/">Home</Link>
                <Link className={STYLE} href="/sports">Sports</Link>
                <Link className={STYLE} href="/sports/register">Register</Link>
            </div>
            <div>
                <Login />
                <Logout />
            </div>
        </nav>
    )
}
