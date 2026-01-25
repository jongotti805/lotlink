import { useParams } from '@tanstack/react-router'

export default function AppointmentDetailPage() {
    const { id } = useParams({ strict: false })

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Appointment #{id}</h1>
            <div className="bg-white p-6 rounded-lg border">
                <p className="text-gray-600">Appointment detail view coming soon</p>
            </div>
        </div>
    )
}
