import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/lib/auth-context'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pawhero - Conectando mascotas con familias en Chile',
  description: 'Plataforma de adopción de mascotas que conecta refugios y familias adoptivas en Chile. Encuentra tu compañero perfecto hoy.',
  keywords: ['adopción mascotas', 'refugios Chile', 'perros', 'gatos', 'adopción responsable'],
  authors: [{ name: 'Pawhero Team' }],
  openGraph: {
    title: 'Pawhero - Adopción de mascotas en Chile',
    description: 'Conectamos mascotas en refugios con familias amorosas',
    type: 'website',
    locale: 'es_CL',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es-CL">
      <body className={inter.className}>
        <AuthProvider>
          <div className="min-h-screen bg-gray-50">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}