import Link from 'next/link'

export default function AuthCodeErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🐾 Pawhero</h1>
          <div className="card">
            <div className="text-center">
              <div className="text-6xl mb-4">❌</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Error de Autenticación
              </h2>
              <p className="text-gray-600 mb-6">
                Hubo un problema al procesar tu inicio de sesión.
                Por favor, intenta nuevamente.
              </p>
              <div className="space-y-4">
                <Link href="/auth/signin" className="btn-primary block">
                  Volver a Iniciar Sesión
                </Link>
                <Link href="/" className="btn-secondary block">
                  Ir al Inicio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}