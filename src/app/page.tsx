import LogoIconCC from "@/components/ui/LogoIconCC";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import Portada from '/public/images/Portada.jpg'
import AnillosIcon from "@/components/ui/AnillosIcon";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import Link from "next/link";

export default function Home() {
  return (
    <main className="h-auto">
      <Image src={Portada} alt="Boda Camila y Camilo" layout="fill" objectFit="cover" />
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild className='absolute top-8 right-8 z-30'>
          <AnillosIcon className="transform cursor-pointer fill-white" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="mt-1 mr-2">
          <DropdownMenuItem className="cursor-pointer">
            <Link href='/admin/login'>Iniciar Sesión</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="bg-black w-full h-full absolute top-0 opacity-35 z-10" />
      <section className="w-full absolute top-0 z-20">
        <header className="flex justify-center pt-14">
          <div>
            <LogoIconCC color="white" />
          </div>
        </header>
        <div className=" flex flex-col items-center mt-8">
          <div className="w-[360px] text-center space-y-4">
            <p className="fontStyles text-white !tracking-[0.5px] text-[16px]">En los caminos de la vida, encontramos un amor que trasciende las estaciones. Con corazones abiertos y llenos de gratitud, queremos invitarte a compartir esta nueva aventura juntos que aquí comienza, donde cada paso será dado de la mano de Dios.</p>
            <Separator className="w-[120px] m-auto" />
            <p className="fontStyles text-white !tracking-[0.5px] text-[16px]">28. 12. 2024</p>
          </div>
        </div>
      </section>
    </main>
  );
}
