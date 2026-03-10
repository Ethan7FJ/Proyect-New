export function Register() {
  return (
    <div className="mt-20">
      <form className="flex flex-col gap-4 w-full max-w-sm mx-auto p-4 border border-gray-300 rounded shadow bg-white">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Registrarse</h2>
        <input
          type="email"
          placeholder="Correo electrónico"
          className="text-black w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="password"
          placeholder="Contraseña"
          className="text-black w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition duration-150"
        >
          Registrarse
        </button>
      </form>
    </div>
  )
}
