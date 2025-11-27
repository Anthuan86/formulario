import { useState } from 'react';
import SignaturePad from '../../components/SignaturePad';
import { formService } from '../../services/api';
import { downloadPDF } from '../../utils/pdfGenerator';

interface ChequeoMedicoProps {
  onSaved: () => void;
}

const ChequeoMedico = ({ onSaved }: ChequeoMedicoProps) => {
  const [formData, setFormData] = useState({
    fecha: '',
    nombre_completo: '',
    identificacion: '',
    edad: '',
    peso: '',
    altura: '',
    presion_arterial: '',
    frecuencia_cardiaca: '',
    temperatura: '',
    sintomas: '',
    medicamentos_actuales: '',
    alergias: '',
    observaciones: '',
    apto_para_trabajo: 'si',
  });
  const [signature, setSignature] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
      await formService.create('chequeo_medico', formData, signature);
      setSuccess('Chequeo médico guardado exitosamente');
      setTimeout(() => {
        onSaved();
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al guardar el chequeo');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    downloadPDF('chequeo_medico', formData, signature);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Chequeo Médico</h2>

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
              Edad
            </label>
            <input
              type="number"
              name="edad"
              value={formData.edad}
              onChange={handleChange}
              required
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Peso (kg)
            </label>
            <input
              type="number"
              name="peso"
              value={formData.peso}
              onChange={handleChange}
              required
              step="0.1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Altura (cm)
            </label>
            <input
              type="number"
              name="altura"
              value={formData.altura}
              onChange={handleChange}
              required
              step="0.1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Presión Arterial
            </label>
            <input
              type="text"
              name="presion_arterial"
              value={formData.presion_arterial}
              onChange={handleChange}
              required
              placeholder="120/80"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Frecuencia Cardíaca (bpm)
            </label>
            <input
              type="number"
              name="frecuencia_cardiaca"
              value={formData.frecuencia_cardiaca}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Temperatura (°C)
            </label>
            <input
              type="number"
              name="temperatura"
              value={formData.temperatura}
              onChange={handleChange}
              required
              step="0.1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Apto para Trabajo
            </label>
            <select
              name="apto_para_trabajo"
              value={formData.apto_para_trabajo}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="si">Sí</option>
              <option value="no">No</option>
              <option value="con_restricciones">Con Restricciones</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Síntomas Actuales
          </label>
          <textarea
            name="sintomas"
            value={formData.sintomas}
            onChange={handleChange}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ninguno o describir síntomas"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Medicamentos Actuales
          </label>
          <textarea
            name="medicamentos_actuales"
            value={formData.medicamentos_actuales}
            onChange={handleChange}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ninguno o listar medicamentos"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Alergias
          </label>
          <textarea
            name="alergias"
            value={formData.alergias}
            onChange={handleChange}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ninguna o listar alergias"
          />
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

        <SignaturePad onSave={setSignature} />

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? 'Guardando...' : 'Guardar Chequeo'}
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

export default ChequeoMedico;
