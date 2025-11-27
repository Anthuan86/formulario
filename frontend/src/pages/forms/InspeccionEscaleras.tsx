import { useState } from 'react';
import SignaturePad from '../../components/SignaturePad';
import { formService } from '../../services/api';
import { downloadPDF } from '../../utils/pdfGenerator';

interface InspeccionEscalerasProps {
  onSaved: () => void;
}

const InspeccionEscaleras = ({ onSaved }: InspeccionEscalerasProps) => {
  const [formData, setFormData] = useState({
    fecha: '',
    ubicacion: '',
    tipo_escalera: '',
    inspector: '',
    identificacion_escalera: '',
    peldanos_en_buen_estado: false,
    barandas_seguras: false,
    superficie_antideslizante: false,
    iluminacion_adecuada: false,
    sin_obstrucciones: false,
    senalizacion_presente: false,
    estructura_estable: false,
    limpieza_adecuada: false,
    observaciones: '',
    accion_correctiva: '',
    estado_general: 'bueno',
  });
  const [signature, setSignature] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!signature) {
      setError('Por favor, agregue su firma');
      return;
    }

    setLoading(true);

    try {
      await formService.create('inspeccion_escaleras', formData, signature);
      setSuccess('Inspección guardada exitosamente');
      setTimeout(() => {
        onSaved();
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al guardar la inspección');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    downloadPDF('inspeccion_escaleras', formData, signature);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Inspección de Escaleras</h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha de Inspección
            </label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ubicación
            </label>
            <input
              type="text"
              name="ubicacion"
              value={formData.ubicacion}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de Escalera
            </label>
            <select
              name="tipo_escalera"
              value={formData.tipo_escalera}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Seleccione...</option>
              <option value="fija">Fija</option>
              <option value="portatil">Portátil</option>
              <option value="extension">Extensión</option>
              <option value="tijera">Tijera</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Inspector
            </label>
            <input
              type="text"
              name="inspector"
              value={formData.inspector}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Identificación de Escalera
            </label>
            <input
              type="text"
              name="identificacion_escalera"
              value={formData.identificacion_escalera}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estado General
            </label>
            <select
              name="estado_general"
              value={formData.estado_general}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="bueno">Bueno</option>
              <option value="regular">Regular</option>
              <option value="malo">Malo</option>
            </select>
          </div>
        </div>

        <div className="border-t pt-4">
          <h3 className="text-xl font-semibold mb-4">Puntos de Verificación</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="peldanos_en_buen_estado"
                checked={formData.peldanos_en_buen_estado}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Peldaños en buen estado</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="barandas_seguras"
                checked={formData.barandas_seguras}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Barandas seguras</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="superficie_antideslizante"
                checked={formData.superficie_antideslizante}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Superficie antideslizante</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="iluminacion_adecuada"
                checked={formData.iluminacion_adecuada}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Iluminación adecuada</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="sin_obstrucciones"
                checked={formData.sin_obstrucciones}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Sin obstrucciones</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="senalizacion_presente"
                checked={formData.senalizacion_presente}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Señalización presente</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="estructura_estable"
                checked={formData.estructura_estable}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Estructura estable</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="limpieza_adecuada"
                checked={formData.limpieza_adecuada}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Limpieza adecuada</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Observaciones
          </label>
          <textarea
            name="observaciones"
            value={formData.observaciones}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Acción Correctiva Requerida
          </label>
          <textarea
            name="accion_correctiva"
            value={formData.accion_correctiva}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <SignaturePad onSave={setSignature} />

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? 'Guardando...' : 'Guardar Inspección'}
          </button>

          {signature && (
            <button
              type="button"
              onClick={handleDownloadPDF}
              className="flex-1 bg-green-600 text-white py-3 rounded-md hover:bg-green-700 transition"
            >
              Descargar PDF
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default InspeccionEscaleras;
