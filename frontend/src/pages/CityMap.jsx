import { useState } from 'react'
import AppLayout from '../layouts/AppLayout'
import MapView from '../components/MapView'
import MonitorFilters from '../components/MonitorFilters'
import ProblemDetailPanel from '../components/ProblemDetailPanel'
import { ErrorState, EmptyState } from '../components/StateViews'
import { MapSkeleton } from '../components/Skeleton'
import { useCity } from '../hooks/CityContext'
import { useApi } from '../hooks/useApi'
import { api } from '../services/api'
import { Map as MapIcon } from 'lucide-react'

export default function CityMonitor() {
  const { selectedCityId, selectedCity, loading: cityLoading } = useCity()
  const [filters, setFilters] = useState({
    problem_type: [], severity: [], status: [],
  })
  const [selectedId, setSelectedId] = useState(null)


  const { data: problems, loading, error, reload } = useApi(
    () => api.getMapProblems({ city_id: selectedCityId, ...filters }),
    [selectedCityId, JSON.stringify(filters)],
    { skip: !selectedCityId }
  )

  const { data: selectedProblem, loading: detailLoading } = useApi(
    () => api.getProblem(selectedId),
    [selectedId],
    { skip: !selectedId }
  )

  // Show the skeleton until cities AND the first batch of problems have loaded.
  const initialLoading = cityLoading || (loading && !problems)

  return (
    <AppLayout title="City Map" description={selectedCity ? `Interactive map of ${selectedCity.name}` : undefined}>
      {initialLoading && <MapSkeleton />}
      {error && <ErrorState error={error} onRetry={reload} />}

      {selectedCity && !initialLoading && (
        <div className="grid lg:grid-cols-[280px_1fr] gap-6 items-start">
          <MonitorFilters filters={filters} setFilters={setFilters} />

          <div className="grid gap-4" style={{ gridTemplateColumns: selectedId ? '1fr 320px' : '1fr' }}>
            <div className="h-[560px] panel overflow-hidden">
              {problems && problems.length === 0 ? (
                <EmptyState
                  title="No infrastructure problems match the selected filters."
                  description="Try clearing a filter or selecting a different city."
                  icon={MapIcon}
                />
              ) : (
                <MapView
                  center={[selectedCity.center_latitude, selectedCity.center_longitude]}
                  zoom={selectedCity.default_zoom}
                  problems={problems || []}
                  onSelect={(p) => setSelectedId(p.id)}
                />
              )}
            </div>

            {selectedId && (
              <div className="h-[560px]">
                <ProblemDetailPanel problem={selectedProblem} loading={detailLoading} onClose={() => setSelectedId(null)} />
              </div>
            )}
          </div>
        </div>
      )}
    </AppLayout>
  )
}
