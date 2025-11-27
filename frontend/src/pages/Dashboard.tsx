import { useState, useEffect } from 'react';
import { formService } from '../services/api';
import { Form } from '../types';
import { downloadPDF } from '../utils/pdfGenerator';
import RegistroAsistencia from './forms/RegistroAsistencia';
import ChequeoMedico from './forms/ChequeoMedico';
import InspeccionEscaleras from './forms/InspeccionEscaleras';
import ListaVerificacionEscaleras from './forms/ListaVerificacionEscaleras';

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard = ({ onLogout }: DashboardProps) => {
  const [forms, setForms] = useState<Form[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedForm, setSelectedForm] = useState<string | null>(null);
  const [view, setView] = useState<'list' | 'new'>('list');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const loadForms = async () => {
    try {
      const data = await formService.getAll();
      setForms(data);
    } catch (error) {
      console.error('Error al cargar formularios:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadForms();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Está seguro de eliminar este formulario?')) return;

    try {
      await formService.delete(id);
      loadForms();
    } catch (error) {
      console.error('Error al eliminar formulario:', error);
    }
  };

  const handleDownloadPDF = (form: Form) => {
    downloadPDF(form.form_type, form.form_data, form.signature);
  };

  const handleFormSaved = () => {
    setView('list');
    setSelectedForm(null);
    loadForms();
  };

  const getFormTypeName = (type: string) => {
    const names: Record<string, string> = {
      registro_asistencia: 'Registro de Asistencia',
      chequeo_medico: 'Chequeo Médico',
      inspeccion_escaleras: 'Inspección de Escaleras',
      lista_verificacion_escaleras: 'Lista de Verificación - Escaleras',
    };
    return names[type] || type;
  };

  const renderFormComponent = () => {
    switch (selectedForm) {
      case 'registro_asistencia':
        return <RegistroAsistencia onSaved={handleFormSaved} />;
      case 'chequeo_medico':
        return <ChequeoMedico onSaved={handleFormSaved} />;
      case 'inspeccion_escaleras':
        return <InspeccionEscaleras onSaved={handleFormSaved} />;
      case 'lista_verificacion_escaleras':
        return <ListaVerificacionEscaleras onSaved={handleFormSaved} />;
      default:
        return null;
    }
  };

  if (view === 'new' && selectedForm) {
    return (
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <button
                  onClick={() => {
                    setView('list');
                    setSelectedForm(null);
                  }}
                  className="text-blue-600 hover:text-blue-800"
                >
                  ← Volver al Dashboard
                </button>
              </div>
            </div>
          </div>
        </nav>
        <div className="py-6">
          {renderFormComponent()}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold">Sistema de Formularios</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Bienvenido, {user.username}</span>
              <button
                onClick={onLogout}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Crear Nuevo Formulario</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => {
                setSelectedForm('registro_asistencia');
                setView('new');
              }}
              className="bg-blue-600 text-white p-6 rounded-lg hover:bg-blue-700 transition text-center"
            >
              <div className="text-lg font-semibold">Registro de Asistencia</div>
            </button>

            <button
              onClick={() => {
                setSelectedForm('chequeo_medico');
                setView('new');
              }}
              className="bg-green-600 text-white p-6 rounded-lg hover:bg-green-700 transition text-center"
            >
              <div className="text-lg font-semibold">Chequeo Médico</div>
            </button>

            <button
              onClick={() => {
                setSelectedForm('inspeccion_escaleras');
                setView('new');
              }}
              className="bg-purple-600 text-white p-6 rounded-lg hover:bg-purple-700 transition text-center"
            >
              <div className="text-lg font-semibold">Inspección de Escaleras</div>
            </button>

            <button
              onClick={() => {
                setSelectedForm('lista_verificacion_escaleras');
                setView('new');
              }}
              className="bg-orange-600 text-white p-6 rounded-lg hover:bg-orange-700 transition text-center"
            >
              <div className="text-lg font-semibold">Lista de Verificación</div>
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Formularios Guardados</h2>

          {loading ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Cargando formularios...</p>
            </div>
          ) : forms.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-600">No hay formularios guardados aún.</p>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Tipo
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Fecha
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {forms.map((form) => (
                    <tr key={form.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {form.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {getFormTypeName(form.form_type)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(form.created_at!).toLocaleString('es-ES')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button
                          onClick={() => handleDownloadPDF(form)}
                          className="text-green-600 hover:text-green-900"
                        >
                          Descargar PDF
                        </button>
                        <button
                          onClick={() => handleDelete(form.id!)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
