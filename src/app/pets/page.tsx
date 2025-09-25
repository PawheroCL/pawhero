'use client'

import { useState, useEffect } from 'react'
import NavBar from '@/components/layout/NavBar'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/database.types'

type Pet = Database['public']['Tables']['pets']['Row'] & {
  shelters: {
    name: string
    city: string
    region: string
  }
}

export default function PetsPage() {
  const [pets, setPets] = useState<Pet[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    type: '',
    size: '',
    city: '',
  })

  useEffect(() => {
    fetchPets()
  }, [filters])

  const fetchPets = async () => {
    setLoading(true)
    try {
      let query = supabase
        .from('pets')
        .select(`
          *,
          shelters!inner(name, city, region)
        `)
        .eq('status', 'available')
        .order('created_at', { ascending: false })

      if (filters.type) {
        query = query.eq('type', filters.type)
      }
      if (filters.size) {
        query = query.eq('size', filters.size)
      }
      if (filters.city) {
        query = query.ilike('shelters.city', `%${filters.city}%`)
      }

      const { data, error } = await query.limit(20)

      if (error) {
        console.error('Error fetching pets:', error)
        return
      }

      setPets(data || [])
    } catch (err) {
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const clearFilters = () => {
    setFilters({ type: '', size: '', city: '' })
  }

  return (
    <div className="min-h-screen">
      <NavBar />

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Mascotas Disponibles para Adopción 🐾
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encuentra tu compañero perfecto entre cientos de mascotas que buscan un hogar lleno de amor
          </p>
        </div>

        {/* Filters */}
        <div className="card mb-8">
          <h3 className="text-lg font-semibold mb-4">Filtros</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Mascota
              </label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">Todos</option>
                <option value="dog">Perros</option>
                <option value="cat">Gatos</option>
                <option value="other">Otros</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tamaño
              </label>
              <select
                value={filters.size}
                onChange={(e) => setFilters({ ...filters, size: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">Todos</option>
                <option value="small">Pequeño</option>
                <option value="medium">Mediano</option>
                <option value="large">Grande</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ciudad
              </label>
              <input
                type="text"
                value={filters.city}
                onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                placeholder="Ej: Santiago"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="w-full btn-secondary"
              >
                Limpiar Filtros
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : pets.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">😔</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No encontramos mascotas con esos criterios
            </h3>
            <p className="text-gray-600 mb-4">
              Intenta ajustar tus filtros o revisa más tarde
            </p>
            <button onClick={clearFilters} className="btn-primary">
              Ver Todas las Mascotas
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-gray-600">
                Mostrando {pets.length} mascotas disponibles
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pets.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function PetCard({ pet }: { pet: Pet }) {
  const ageInYears = Math.floor(pet.age_months / 12)
  const ageInMonths = pet.age_months % 12

  const getTypeEmoji = (type: string) => {
    switch (type) {
      case 'dog': return '🐕'
      case 'cat': return '🐱'
      default: return '🐾'
    }
  }

  const getSizeLabel = (size: string) => {
    switch (size) {
      case 'small': return 'Pequeño'
      case 'medium': return 'Mediano'
      case 'large': return 'Grande'
      default: return size
    }
  }

  return (
    <div className="card hover:shadow-lg transition-shadow cursor-pointer">
      <div className="relative">
        {pet.primary_image_url ? (
          <img
            src={pet.primary_image_url}
            alt={pet.name}
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
        ) : (
          <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
            <span className="text-6xl">{getTypeEmoji(pet.type)}</span>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-900">{pet.name}</h3>
          <span className="text-2xl">{getTypeEmoji(pet.type)}</span>
        </div>

        <div className="flex items-center text-sm text-gray-600 space-x-4">
          <span>{getSizeLabel(pet.size)}</span>
          <span>
            {ageInYears > 0 && `${ageInYears} año${ageInYears > 1 ? 's' : ''}`}
            {ageInMonths > 0 && ` ${ageInMonths} mes${ageInMonths > 1 ? 'es' : ''}`}
          </span>
          <span className="capitalize">{pet.gender}</span>
        </div>

        {pet.breed && (
          <p className="text-sm text-gray-600">Raza: {pet.breed}</p>
        )}

        <p className="text-sm text-gray-700 line-clamp-3">
          {pet.description}
        </p>

        <div className="flex items-center text-sm text-gray-600">
          <span>📍 {pet.shelters.city}, {pet.shelters.region}</span>
        </div>

        <div className="flex items-center space-x-2 text-sm">
          {pet.is_vaccinated && (
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
              Vacunado
            </span>
          )}
          {pet.is_sterilized && (
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
              Esterilizado
            </span>
          )}
        </div>

        <div className="pt-4 flex space-x-2">
          <button className="flex-1 btn-primary">
            Ver Detalles
          </button>
          <button className="btn-secondary">
            ❤️
          </button>
        </div>
      </div>
    </div>
  )
}