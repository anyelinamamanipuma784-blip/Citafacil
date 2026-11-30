-- Agrega la columna imagen a servicios y asigna las fotos de ejemplo.
-- Ejecutar UNA SOLA VEZ, después de citafacil_db.sql.
SET NAMES utf8mb4;
USE citafacil_db;

ALTER TABLE servicios
  ADD COLUMN imagen VARCHAR(255) NULL AFTER categoria;

UPDATE servicios SET imagen = '/images/servicios/manicure-clasico.jpg'  WHERE nombre = 'Manicure clásico';
UPDATE servicios SET imagen = '/images/servicios/manicure-gel.jpg'      WHERE nombre = 'Manicure en gel';
UPDATE servicios SET imagen = '/images/servicios/pedicure-spa.jpg'      WHERE nombre = 'Pedicure spa';
UPDATE servicios SET imagen = '/images/servicios/corte-cabello.jpg'     WHERE nombre = 'Corte de cabello';
UPDATE servicios SET imagen = '/images/servicios/peinado-evento.jpg'    WHERE nombre = 'Peinado para evento';
UPDATE servicios SET imagen = '/images/servicios/tratamiento-capilar.jpg' WHERE nombre = 'Tratamiento capilar hidratante';
UPDATE servicios SET imagen = '/images/servicios/limpieza-facial.jpg'   WHERE nombre = 'Limpieza facial profunda';
UPDATE servicios SET imagen = '/images/servicios/maquillaje-social.jpg' WHERE nombre = 'Maquillaje social';