const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Límite por tipo de archivo
const MAX_FILE_SIZE_DEFAULT = 10 * 1024 * 1024; // 10MB
const MAX_FILE_SIZE_ZIP = 50 * 1024 * 1024;     // 50MB
const MAX_FILE_SIZE_RAR = 50 * 1024 * 1024;     // 50MB

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const personaId = req.params.id;
    const dir = `uploads/personas/${personaId}`;

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const field = file.fieldname;
    const originalName = path.basename(file.originalname, path.extname(file.originalname));
    const sanitized = originalName.replace(/[^a-z0-9_\-]/gi, '_');
    const ext = path.extname(file.originalname);
    cb(null, `${field} - ${sanitized}${ext}`);
  }
});

// Filtro de extensiones permitidas
const fileFilter = (req, file, cb) => {
  const allowedExtensions = /pdf|docx|doc|png|jpg|jpeg|pptx|xlsx|zip|rar/;
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedExtensions.test(ext)) {
    cb(null, true);
  } else {
    cb(new Error(`Tipo de archivo no permitido: ${ext}`));
  }
};

// Configura multer con el mayor tamaño posible: 50MB (para .rar)
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE_RAR
  }
}).fields([
  { name: 'photo_url', maxCount: 10 }
 
]);

// Validación por tipo de archivo
const validateFileSizes = (req, res, next) => {
  const files = req.files || {};
  for (const field in files) {
    for (const file of files[field]) {
      const ext = path.extname(file.originalname).toLowerCase();
      const size = file.size;

      if (ext === '.rar' && size > MAX_FILE_SIZE_RAR) {
        return res.status(400).json({
          error: `El archivo RAR "${file.originalname}" excede el tamaño máximo de 50MB`
        });
      }

      if (ext === '.zip' && size > MAX_FILE_SIZE_ZIP) {
        return res.status(400).json({
          error: `El archivo ZIP "${file.originalname}" excede el tamaño máximo de 25MB`
        });
      }

      if (!['.zip', '.rar'].includes(ext) && size > MAX_FILE_SIZE_DEFAULT) {
        return res.status(400).json({
          error: `El archivo "${file.originalname}" excede el tamaño máximo de 10MB`
        });
      }
    }
  }
  next();
};

// Exporta como arreglo de middlewares
module.exports = [upload, validateFileSizes];
