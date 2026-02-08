import { Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export default function NavBar() {
    return (
        <nav className="border-b border-gray-200 bg-white">
            <div className="container mx-auto flex h-16 items-center px-4">
                <Link href="/" className="flex items-center gap-2 text-xl font-semibold " >
                    <Briefcase />
                    Job Tracker
                </Link>

                <div className="flex items-center gap-4">
                    <Link href="/sign-up" > <Button variant="ghost" className="text-gray-700 hover:text-black"> Sign up </Button> </Link>
                    <Link href="/sign-in " ><Button className="bg-primary hover:bg-primary/90"> Login </Button></Link>
                </div>
            </div>

        </nav>
    )
}