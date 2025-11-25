import AnillosIcon from "@/components/ui/AnillosIcon";
import Link from "next/link";

export default function authLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-full flex flex-col">
            {children}
            <footer className="h-[20%] m-auto">
                <Link href='/'>
                    <AnillosIcon className="transform cursor-pointer fill-[#ffb700]" />
                </Link>
            </footer>
        </div>
    )
}