'use client'

import { useAuth } from '@/lib/auth-context'
import NavBar from '@/components/layout/NavBar'
import Link from 'next/link'

export default function DashboardPage() {
  const { user, profile, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen">
        <NavBar />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen">
        <NavBar />
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">Acceso Restringido</h1>
            <p className="mt-2 text-gray-600">
              Necesitas iniciar sesión para acceder a tu dashboard.
            </p>
            <Link href="/auth/signin" className="mt-4 inline-block btn-primary">
              Iniciar Sesión
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <NavBar />

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            ¡Hola, {profile?.full_name || user.email}! 👋
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            {profile?.role === 'shelter_admin'
              ? 'Bienvenido a tu panel de administración de refugio'
              : 'Bienvenido a tu dashboard de adopción'
            }
          </p>
        </div>

        {profile?.role === 'shelter_admin' ? (
          <AdminDashboard />
        ) : (
          <AdopterDashboard />
        )}
      </div>
    </div>
  )
}

function AdopterDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">🔍 Explorar Mascotas</h3>
        <p className="text-gray-600 mb-4">
          Descubre mascotas disponibles para adopción en tu área
        </p>
        <Link href="/pets" className="btn-primary">
          Ver Mascotas
        </Link>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">❤️ Mis Favoritos</h3>
        <p className="text-gray-600 mb-4">
          Revisa las mascotas que has guardado como favoritas
        </p>
        <Link href="/favorites" className="btn-secondary">
          Ver Favoritos
        </Link>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">📋 Mis Solicitudes</h3>
        <p className="text-gray-600 mb-4">
          Revisa el estado de tus solicitudes de adopción
        </p>
        <Link href="/applications" className="btn-secondary">
          Ver Solicitudes
        </Link>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">👤 Mi Perfil</h3>
        <p className="text-gray-600 mb-4">
          Actualiza tu información personal y preferencias
        </p>
        <Link href="/profile" className="btn-secondary">
          Editar Perfil
        </Link>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">🎯 Recomendaciones</h3>
        <p className="text-gray-600 mb-4">
          Mascotas que podrían interesarte basado en tus preferencias
        </p>
        <Link href="/pets?recommended=true" className="btn-secondary">
          Ver Recomendaciones
        </Link>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">🤝 Cómo Ayudar</h3>
        <p className="text-gray-600 mb-4">
          Descubre maneras de ayudar a más mascotas encontrar hogar
        </p>
        <Link href="/help" className="btn-secondary">
          Más Información
        </Link>
      </div>
    </div>
  )
}

function AdminDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">🏠 Mi Refugio</h3>
        <p className="text-gray-600 mb-4">
          Gestiona la información y configuración de tu refugio
        </p>
        <Link href="/admin/shelter" className="btn-primary">
          Administrar Refugio
        </Link>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">🐕 Mis Mascotas</h3>
        <p className="text-gray-600 mb-4">
          Agrega, edita y administra las mascotas de tu refugio
        </p>
        <Link href="/admin/pets" className="btn-secondary">
          Gestionar Mascotas
        </Link>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">📨 Solicitudes</h3>
        <p className="text-gray-600 mb-4">
          Revisa y gestiona solicitudes de adopción
        </p>
        <Link href="/admin/applications" className="btn-secondary">
          Ver Solicitudes
        </Link>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">📊 Estadísticas</h3>
        <p className="text-gray-600 mb-4">
          Visualiza métricas y estadísticas de adopción
        </p>
        <Link href="/admin/analytics" className="btn-secondary">
          Ver Estadísticas
        </Link>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">🎯 Promocionar</h3>
        <p className="text-gray-600 mb-4">
          Herramientas para promocionar tus mascotas
        </p>
        <Link href="/admin/promote" className="btn-secondary">
          Promocionar
        </Link>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">⚙️ Configuración</h3>
        <p className="text-gray-600 mb-4">
          Ajustes avanzados y configuración del refugio
        </p>
        <Link href="/admin/settings" className="btn-secondary">
          Configurar
        </Link>
      </div>
    </div>
  )
}