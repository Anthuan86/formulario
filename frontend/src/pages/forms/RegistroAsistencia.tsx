import { useState } from 'react';
import SignaturePad from '../../components/SignaturePad';
import { formService } from '../../services/api';
import { downloadPDF } from '../../utils/pdfGenerator';

interface RegistroAsistenciaProps {
  onSaved: () => void;
}

const RegistroAsistencia = ({ onSaved }: RegistroAsistenciaProps) => {
  const [formData, setFormData] = useState({
    fecha: '',
    nombre_completo: '',
    identificacion: '',
    empresa: '',
    cargo: '',
    hora_entrada: '',
    hora_salida: '',
    proposito_visita: '',
    area_visitada: '',
  });
  const [signature, setSignature] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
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
      await formService.create('registro_asistencia', formData, signature);
      setSuccess('Registro guardado exitosamente');
      setTimeout(() => {
        onSaved();
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al guardar el registro');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    downloadPDF('registro_asistencia', formData, signature);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Registro de Asistencia</h2>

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
              Fecha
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
              Nombre Completo
            </label>
            <input
              type="text"
              name="nombre_completo"
              value={formData.nombre_completo}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Identificación
            </label>
            <input
              type="text"
              name="identificacion"
              value={formData.identificacion}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Empresa
            </label>
            <input
              type="text"
              name="empresa"
              value={formData.empresa}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cargo
            </label>
            <input
              type="text"
              name="cargo"
              value={formData.cargo}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hora de Entrada
            </label>
            <input
              type="time"
              name="hora_entrada"
              value={formData.hora_entrada}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hora de Salida
            </label>
            <input
              type="time"
              name="hora_salida"
              value={formData.hora_salida}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Área Visitada
            </label>
            <input
              type="text"
              name="area_visitada"
              value={formData.area_visitada}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Propósito de la Visita
          </label>
          <textarea
            name="proposito_visita"
            value={formData.proposito_visita}
            onChange={handleChange}
            required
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
            {loading ? 'Guardando...' : 'Guardar Registro'}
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

export default RegistroAsistencia;
