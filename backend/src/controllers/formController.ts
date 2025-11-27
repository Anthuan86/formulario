import { Response } from 'express';
import { FormModel } from '../models/Form';
import { AuthRequest } from '../middleware/auth';

export const createForm = async (req: AuthRequest, res: Response) => {
  try {
    const { formType, formData, signature } = req.body;
    const userId = req.userId!;

    if (!formType || !formData) {
      return res.status(400).json({ message: 'Tipo de formulario y datos son requeridos' });
    }

    const formId = await FormModel.create(userId, formType, formData, signature);

    res.status(201).json({
      message: 'Formulario guardado exitosamente',
      formId
    });
  } catch (error) {
    console.error('Error al guardar formulario:', error);
    res.status(500).json({ message: 'Error al guardar formulario' });
  }
};

export const getForms = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const forms = await FormModel.findByUserId(userId);

    const parsedForms = forms.map(form => ({
      ...form,
      form_data: JSON.parse(form.form_data)
    }));

    res.json(parsedForms);
  } catch (error) {
    console.error('Error al obtener formularios:', error);
    res.status(500).json({ message: 'Error al obtener formularios' });
  }
};

export const getFormById = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const formId = parseInt(req.params.id);

    const form = await FormModel.findById(formId);

    if (!form) {
      return res.status(404).json({ message: 'Formulario no encontrado' });
    }

    if (form.user_id !== userId) {
      return res.status(403).json({ message: 'No autorizado' });
    }

    res.json({
      ...form,
      form_data: JSON.parse(form.form_data)
    });
  } catch (error) {
    console.error('Error al obtener formulario:', error);
    res.status(500).json({ message: 'Error al obtener formulario' });
  }
};

export const deleteForm = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const formId = parseInt(req.params.id);

    await FormModel.deleteById(formId, userId);

    res.json({ message: 'Formulario eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar formulario:', error);
    res.status(500).json({ message: 'Error al eliminar formulario' });
  }
};
