import { useState } from 'react';
import SignaturePad from '../../components/SignaturePad';
import { formService } from '../../services/api';
import { downloadPDF } from '../../utils/pdfGenerator';

interface ListaVerificacionEscalerasProps {
  onSaved: () => void;
}

const ListaVerificacionEscaleras = ({ onSaved }: ListaVerificacionEscalerasProps) => {
  const [formData, setFormData] = useState({
    fecha: '',
    ubicacion: '',
    verificador: '',
    identificacion_escalera: '',
    material_construccion: '',
    numero_peldanos: '',
    ancho_escalera: '',
    altura_total: '',
    // Verificaciones estructurales
    grietas_o_roturas: false,
    corrosion: false,
    soldaduras_defectuosas: false,
    pernos_flojos: false,
    // Verificaciones de seguridad
    cinta_antideslizante: false,
    pasamanos_firmes: false,
    zapatas_antideslizantes: false,
    etiqueta_carga_maxima: false,
    // Verificaciones de mantenimiento
    pintura_en_buen_estado: false,
    libre_de_grasa_aceite: false,
    piezas_moviles_lubricadas: false,
    almacenamiento_adecuado: false,
    // Resultados
    resultado_verificacion: 'aprobada',
    fecha_proxima_inspeccion: '',
    observaciones: '',
    acciones_correctivas: '',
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
      await formService.create('lista_verificacion_escaleras', formData, signature);
      setSuccess('Lista de verificación guardada exitosamente');
      setTimeout(() => {
        onSaved();
      }, 1500);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al guardar la lista');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    downloadPDF('lista_verificacion_escaleras', formData, signature);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Lista de Verificación - Escaleras</h2>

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
              Fecha de Verificación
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
              Verificador
            </label>
            <input
              type="text"
              name="verificador"
              value={formData.verificador}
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
              Material de Construcción
            </label>
            <select
              name="material_construccion"
              value={formData.material_construccion}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Seleccione...</option>
              <option value="aluminio">Aluminio</option>
              <option value="fibra_vidrio">Fibra de vidrio</option>
              <option value="madera">Madera</option>
              <option value="acero">Acero</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Número de Peldaños
            </label>
            <input
              type="number"
              name="numero_peldanos"
              value={formData.numero_peldanos}
              onChange={handleChange}
              required
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ancho de Escalera (cm)
            </label>
            <input
              type="number"
              name="ancho_escalera"
              value={formData.ancho_escalera}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Altura Total (m)
            </label>
            <input
              type="number"
              name="altura_total"
              value={formData.altura_total}
              onChange={handleChange}
              required
              step="0.1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="border-t pt-4">
          <h3 className="text-xl font-semibold mb-4">Verificaciones Estructurales</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="grietas_o_roturas"
                checked={formData.grietas_o_roturas}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Sin grietas o roturas</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="corrosion"
                checked={formData.corrosion}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Sin corrosión</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="soldaduras_defectuosas"
                checked={formData.soldaduras_defectuosas}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Soldaduras en buen estado</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="pernos_flojos"
                checked={formData.pernos_flojos}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Pernos ajustados</span>
            </label>
          </div>
        </div>

        <div className="border-t pt-4">
          <h3 className="text-xl font-semibold mb-4">Verificaciones de Seguridad</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="cinta_antideslizante"
                checked={formData.cinta_antideslizante}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Cinta antideslizante presente</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="pasamanos_firmes"
                checked={formData.pasamanos_firmes}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Pasamanos firmes</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="zapatas_antideslizantes"
                checked={formData.zapatas_antideslizantes}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Zapatas antideslizantes</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="etiqueta_carga_maxima"
                checked={formData.etiqueta_carga_maxima}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Etiqueta de carga máxima</span>
            </label>
          </div>
        </div>

        <div className="border-t pt-4">
          <h3 className="text-xl font-semibold mb-4">Verificaciones de Mantenimiento</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="pintura_en_buen_estado"
                checked={formData.pintura_en_buen_estado}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Pintura en buen estado</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="libre_de_grasa_aceite"
                checked={formData.libre_de_grasa_aceite}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Libre de grasa/aceite</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="piezas_moviles_lubricadas"
                checked={formData.piezas_moviles_lubricadas}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Piezas móviles lubricadas</span>
            </label>

            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="almacenamiento_adecuado"
                checked={formData.almacenamiento_adecuado}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-gray-700">Almacenamiento adecuado</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Resultado de Verificación
            </label>
            <select
              name="resultado_verificacion"
              value={formData.resultado_verificacion}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="aprobada">Aprobada</option>
              <option value="aprobada_con_observaciones">Aprobada con Observaciones</option>
              <option value="rechazada">Rechazada</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha Próxima Inspección
            </label>
            <input
              type="date"
              name="fecha_proxima_inspeccion"
              value={formData.fecha_proxima_inspeccion}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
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
            Acciones Correctivas
          </label>
          <textarea
            name="acciones_correctivas"
            value={formData.acciones_correctivas}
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
            {loading ? 'Guardando...' : 'Guardar Lista de Verificación'}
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

export default ListaVerificacionEscaleras;
