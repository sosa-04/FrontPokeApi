export function DeleteConfirmModal({ isOpen, onClose, onConfirm, reportId }) {
  if (!isOpen) return null; // No renderiza nada si no está abierto

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-md p-6 max-w-sm w-full">
        <h2 className="text-lg font-semibold mb-4">Confirmar eliminación</h2>
        <p className="mb-6">
          ¿Estás seguro que quieres eliminar el reporte <strong>{reportId}</strong>?
        </p>
        <div className="flex justify-end space-x-4">
          <button
            className="px-4 py-2 rounded bg-gray-200"
            onClick={onClose}
          >
            Cancelar
          </button>
          <button
            className="px-4 py-2 rounded bg-red-600 text-white"
            onClick={onConfirm}
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
