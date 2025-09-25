import Link from 'next/link'
import NavBar from '@/components/layout/NavBar'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <div className="flex flex-col items-center justify-center min-h-screen py-12">
        <main className="text-center max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            🐾 Pawhero
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Conectando mascotas con familias en Chile
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            La plataforma que facilita la adopción responsable de mascotas,
            uniendo refugios con familias que buscan un nuevo compañero.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="card text-center">
            <div className="text-4xl mb-4">🏠</div>
            <h3 className="text-lg font-semibold mb-2">Para Refugios</h3>
            <p className="text-gray-600">
              Gestiona tus mascotas, solicitudes de adopción y encuentra familias perfectas
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">❤️</div>
            <h3 className="text-lg font-semibold mb-2">Para Familias</h3>
            <p className="text-gray-600">
              Descubre mascotas increíbles y encuentra tu compañero ideal
            </p>
          </div>

          <div className="card text-center">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-lg font-semibold mb-2">Adopción Segura</h3>
            <p className="text-gray-600">
              Proceso transparente y seguro para adopciones responsables
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/pets" className="btn-primary">
            Ver Mascotas Disponibles
          </Link>
          <Link href="/auth/signup" className="btn-secondary">
            Únete Como Refugio
          </Link>
        </div>

        <footer className="mt-16 text-center text-gray-500">
          <p>© 2024 Pawhero - Hecho con ❤️ para las mascotas de Chile</p>
        </footer>
      </main>
      </div>
    </div>
  )
}