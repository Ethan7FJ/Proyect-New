import { HeaderHomeProps } from "@/Components/types/home/auth";

export function HeaderHome({ onLoginClick, onRegisterClick }: HeaderHomeProps) {

  return (
    <div className="flex w-full items-center justify-center gap-4 p-4 bg-gray-700">
      <div>
        <button className="text-white border border-white px-3 py-1 rounded duration-150 hover:bg-white hover:text-black cursor-pointer" onClick={onLoginClick}>Ingresar</button>
      </div>
      <div>
        <button className="text-white border border-white px-3 py-1 rounded duration-150 hover:bg-white hover:text-black cursor-pointer" onClick={onRegisterClick}>Registrarse</button>
      </div>
    </div>
  )
}
