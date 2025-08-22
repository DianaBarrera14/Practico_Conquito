import React, {
  useState,
  forwardRef,
  useImperativeHandle
} from 'react';
import {
  Box,
  Typography,
  Divider,
  Button,
  List,
  ListItem,
  IconButton,
  Snackbar,
  Alert,
  Link,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import DownloadIcon from '@mui/icons-material/Download';
import axios from 'axios';


const EXTENSIONES_PERMITIDAS = ['pdf', 'doc', 'docx', 'png', 'jpg', 'jpeg', 'pptx', 'zip', 'rar', 'xlsx'];
const MAX_DEFAULT_MB = 10;
const MAX_ZIP_MB = 50;
const MAX_RAR_MB = 50;

const AdjuntosPersona = forwardRef(({ personaId }, ref) => {
  const [archivos, setArchivos] = useState({
    photo_url: [],
    
  });

  const [archivosSubidos, setArchivosSubidos] = useState({
    orden_compra: [],
    contrato: [],
    infima_cuantia: [],
    terminos_referencia: [],
    valores_agregados: [],
    preguntas_respuestas: [],
    otros_adjuntos: [],
  });

  const [hayCambios, setHayCambios] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });
  const [dialogoAbierto, setDialogoAbierto] = useState(false);
  const [onConfirmar, setOnConfirmar] = useState(null);

  const mostrarSnackbar = (message, severity = 'info') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ open: false });
  };

  const handleFilesChange = (event, tipo) => {
    const nuevosArchivos = Array.from(event.target.files);

    const archivosValidados = nuevosArchivos.filter((file) => {
      const ext = file.name.split('.').pop().toLowerCase();
      const sizeMB = file.size / (1024 * 1024);

      if (!EXTENSIONES_PERMITIDAS.includes(ext)) {
        mostrarSnackbar(`Extensión no permitida: .${ext}`, 'warning');
        return false;
      }

      if (ext === 'zip' && sizeMB > MAX_ZIP_MB) {
        mostrarSnackbar(`El archivo ZIP supera los ${MAX_ZIP_MB}MB`, 'error');
        return false;
      }

      if (ext === 'rar' && sizeMB > MAX_RAR_MB) {
        mostrarSnackbar(`El archivo RAR supera los ${MAX_RAR_MB}MB`, 'error');
        return false;
      }

      if (!['zip', 'rar'].includes(ext) && sizeMB > MAX_DEFAULT_MB) {
        mostrarSnackbar(`"${file.name}" excede los ${MAX_DEFAULT_MB}MB`, 'error');
        return false;
      }

      return true;
    });

    if (archivosValidados.length > 0) {
      setArchivos((prev) => ({
        ...prev,
        [tipo]: [...(prev[tipo] || []), ...archivosValidados],
      }));
      setHayCambios(true);
    }
  };

  const handleRemoveFile = (tipo, index) => {
    const updated = [...archivos[tipo]];
    updated.splice(index, 1);
    setArchivos((prev) => ({
      ...prev,
      [tipo]: updated,
    }));
    setHayCambios(true);
  };

  const handleGuardarAdjuntos = async () => {
    const formData = new FormData();
    let tieneArchivos = false;

    for (const tipo in archivos) {
      if (archivos[tipo].length > 0) tieneArchivos = true;
      archivos[tipo].forEach((file) => {
        formData.append(tipo, file);
      });
    }

    if (!tieneArchivos) {
      mostrarSnackbar('No hay archivos para subir', 'info');
      return;
    }

    try {
      await axios.post(`/api/personas/${personaId}/adjuntos`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      mostrarSnackbar('Archivos subidos correctamente', 'success');

      const nuevosArchivosSubidos = {};
      for (const tipo in archivos) {
        nuevosArchivosSubidos[tipo] = archivos[tipo].map((file) => {
          const ext = file.name.split('.').pop();
          const nameWithoutExt = file.name
          .replace(`.${ext}`, '')                            // remove file extension
          .replace(/[~ ]/g, '_')                                // replace spaces with a single hyphen
          .replace(/[ñ ]/g, '__')                                // replace spaces with a single hyphen
          .replace(/[^a-z0-9_-]/gi, '__'); 
          const sanitized = nameWithoutExt;
          const nombreGuardado = `${tipo} - ${sanitized}.${ext}`;
          return {
            nombre: file.name,
            ruta: `uploads/personas/${personaId}/${nombreGuardado}`,
          };
        });
      }

      setArchivosSubidos(nuevosArchivosSubidos);
      setArchivos({
        photo_url: [],
        
      });
      setHayCambios(false);
    } catch (error) {
      console.error('Error al subir archivos:', error);
      mostrarSnackbar('Error al subir archivos', 'error');
    }
  };

  const renderFileList = (tipo) => (
    <List dense>
      {archivos[tipo]?.map((file, index) => (
        <ListItem
          key={index}
          secondaryAction={
            <IconButton edge="end" aria-label="delete" onClick={() => handleRemoveFile(tipo, index)}>
              <DeleteIcon />
            </IconButton>
          }
        >
          {file.name}
        </ListItem>
      ))}
    </List>
  );

  const renderArchivosSubidosPorTipo = (tipo) => {
    const archivosTipo = archivosSubidos[tipo];
    if (!archivosTipo || archivosTipo.length === 0) return null;

    return (
      <List dense>
        {archivosTipo.map((file, idx) => (
          <ListItem key={idx}>
            <Tooltip title="Descargar archivo">
              <Link
                href={`/${file.ruta}`}
                target="_blank"
                rel="noopener"
                underline="hover"
                download
                sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
              >
                <DownloadIcon fontSize="small" />
                {file.nombre}
              </Link>
            </Tooltip>
          </ListItem>
        ))}
      </List>
    );
  };

  const camposAdjuntos = [
    { label: 'Foto de la Persona', key: 'photo_url' },
  ];

  // 👉 Expone funciones al padre
  useImperativeHandle(ref, () => ({
    tieneCambios: () => hayCambios,
    mostrarDialogo: (onConfirm) => {
      setOnConfirmar(() => onConfirm);
      setDialogoAbierto(true);
    }
  }));

  return (
    <Box sx={{ p: 3, maxWidth: 800, margin: 'auto' }}>
      <Typography variant="h6" gutterBottom>
        Subir Adjuntos de Persona
      </Typography>

      <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
        Tipos de archivo permitidos: <b>.pdf, .doc, .docx, .jpg, .jpeg, .png, .pptx, .zip, .rar, .xlsx</b><br />
        Tamaño máximo: <b>10MB</b> para documentos e imágenes, <b>50MB</b> para .zip y .rar
      </Typography>

      <Divider sx={{ my: 3 }} />

      {camposAdjuntos.map(({ label, key }) => (
        <Box key={key} sx={{ mb: 4 }}>
          <Typography variant="subtitle1">{label}</Typography>
          <Button variant="contained" component="label" sx={{ mt: 1 }}>
            Seleccionar archivos
            <input
              type="file"
              hidden
              multiple
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.pptx,.zip,.rar,.xlsx"
              onChange={(e) => handleFilesChange(e, key)}
            />
          </Button>

          {archivos[key]?.length > 0 && (
            <Box mt={1}>
              <Typography variant="body2">Archivos por subir:</Typography>
              {renderFileList(key)}
            </Box>
          )}

          {archivosSubidos[key]?.length > 0 && (
            <Box mt={1}>
              <Typography variant="body2" color="text.secondary">
                Archivos subidos:
              </Typography>
              {renderArchivosSubidosPorTipo(key)}
            </Box>
          )}
        </Box>
      ))}

      <Button variant="contained" color="primary" onClick={handleGuardarAdjuntos}>
        Guardar Cambios
      </Button>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>

      <Dialog open={dialogoAbierto} onClose={() => setDialogoAbierto(false)}>
        <DialogTitle>¿Salir sin guardar?</DialogTitle>
        <DialogContent>
          Tienes cambios pendientes sin guardar. ¿Estás seguro de que deseas continuar?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogoAbierto(false)}>Cancelar</Button>
          <Button
            onClick={() => {
              setDialogoAbierto(false);
              setHayCambios(false);
              if (onConfirmar) onConfirmar();
            }}
            color="error"
          >
            Sí, continuar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
});

export default AdjuntosPersona;
