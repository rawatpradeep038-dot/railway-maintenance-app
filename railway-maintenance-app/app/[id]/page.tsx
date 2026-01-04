export default function RakeDetailPage({
  params,
}: {
  params: { id: string }
}) {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Rake Details: {params.id}
      </h1>
      <p>Devices and components will appear here.</p>
    </div>
  )
}
