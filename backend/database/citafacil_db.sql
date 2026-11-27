-- =====================================================
-- Maison Dorée - CitaFácil
-- Script de creación de la base de datos citafacil_db
-- ADVERTENCIA: borra las tablas existentes y las vuelve
-- a crear. Úsalo solo para reiniciar el entorno local.
-- =====================================================

CREATE DATABASE IF NOT EXISTS citafacil_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE citafacil_db;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS reservas;
DROP TABLE IF EXISTS horarios;
DROP TABLE IF EXISTS empleados;
DROP TABLE IF EXISTS servicios;
DROP TABLE IF EXISTS usuarios;
DROP TABLE IF EXISTS configuracion;
SET FOREIGN_KEY_CHECKS = 1;

-- -----------------------------------------------------
-- Tabla: usuarios (clientes y administrador)
-- -----------------------------------------------------
CREATE TABLE usuarios (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(80) NOT NULL,
  apellido VARCHAR(80) NOT NULL,
  correo VARCHAR(120) NOT NULL,
  telefono VARCHAR(20) NULL,
  password VARCHAR(255) NOT NULL,
  rol ENUM('administrador', 'cliente') NOT NULL DEFAULT 'cliente',
  fecha_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_correo (correo)
) ENGINE=InnoDB;

-- -----------------------------------------------------
-- Tabla: servicios
-- duracion está en minutos
-- -----------------------------------------------------
CREATE TABLE servicios (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT NULL,
  categoria VARCHAR(50) NOT NULL,
  precio DECIMAL(8,2) NOT NULL,
  duracion INT UNSIGNED NOT NULL,
  estado ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
  PRIMARY KEY (id),
  CONSTRAINT chk_servicios_precio CHECK (precio >= 0),
  CONSTRAINT chk_servicios_duracion CHECK (duracion > 0)
) ENGINE=InnoDB;

-- -----------------------------------------------------
-- Tabla: empleados
-- -----------------------------------------------------
CREATE TABLE empleados (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(80) NOT NULL,
  apellido VARCHAR(80) NOT NULL,
  telefono VARCHAR(20) NULL,
  especialidad VARCHAR(100) NOT NULL,
  estado ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
  PRIMARY KEY (id)
) ENGINE=InnoDB;

-- -----------------------------------------------------
-- Tabla: horarios
-- dia_semana: 1 = lunes ... 7 = domingo
-- -----------------------------------------------------
CREATE TABLE horarios (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  empleado_id INT UNSIGNED NOT NULL,
  dia_semana TINYINT UNSIGNED NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_horarios_empleado FOREIGN KEY (empleado_id)
    REFERENCES empleados (id)
    ON UPDATE CASCADE
    ON DELETE CASCADE,
  CONSTRAINT chk_horarios_dia CHECK (dia_semana BETWEEN 1 AND 7),
  CONSTRAINT chk_horarios_horas CHECK (hora_fin > hora_inicio)
) ENGINE=InnoDB;

-- -----------------------------------------------------
-- Tabla: reservas
-- -----------------------------------------------------
CREATE TABLE reservas (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  usuario_id INT UNSIGNED NOT NULL,
  servicio_id INT UNSIGNED NOT NULL,
  empleado_id INT UNSIGNED NOT NULL,
  fecha DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  estado ENUM('pendiente', 'confirmada', 'cancelada', 'completada')
    NOT NULL DEFAULT 'pendiente',
  observaciones TEXT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_reservas_usuario FOREIGN KEY (usuario_id)
    REFERENCES usuarios (id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT fk_reservas_servicio FOREIGN KEY (servicio_id)
    REFERENCES servicios (id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT fk_reservas_empleado FOREIGN KEY (empleado_id)
    REFERENCES empleados (id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT chk_reservas_horas CHECK (hora_fin > hora_inicio),
  INDEX idx_reservas_fecha (fecha),
  INDEX idx_reservas_estado (estado),
  INDEX idx_reservas_empleado_fecha (empleado_id, fecha)
) ENGINE=InnoDB;

-- -----------------------------------------------------
-- Tabla: configuracion (una sola fila con los datos del salón)
-- -----------------------------------------------------
CREATE TABLE configuracion (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre_salon VARCHAR(100) NOT NULL,
  direccion VARCHAR(200) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  correo VARCHAR(120) NOT NULL,
  horario_atencion VARCHAR(200) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

-- =====================================================
-- DATOS DE EJEMPLO (reemplázalos por los reales cuando quieras)
-- =====================================================

INSERT INTO configuracion
  (nombre_salon, direccion, telefono, correo, horario_atencion)
VALUES
  ('Maison Dorée',
   'Av. Principal 123 (dirección de ejemplo)',
   '999 999 999',
   'contacto@maisondoree.com',
   'Lunes a sábado de 9:00 a 18:00');

INSERT INTO servicios (nombre, descripcion, categoria, precio, duracion) VALUES
  ('Manicure clásico', 'Limado, cuidado de cutículas y esmaltado tradicional.', 'Uñas', 35.00, 45),
  ('Manicure en gel', 'Esmaltado semipermanente de larga duración con acabado brillante.', 'Uñas', 60.00, 60),
  ('Pedicure spa', 'Exfoliación, hidratación y masaje relajante para tus pies.', 'Uñas', 50.00, 60),
  ('Corte de cabello', 'Corte personalizado según tu tipo de rostro y estilo.', 'Cabello', 45.00, 45),
  ('Peinado para evento', 'Peinados elegantes para bodas, fiestas y ocasiones especiales.', 'Cabello', 80.00, 60),
  ('Tratamiento capilar hidratante', 'Hidratación profunda que devuelve suavidad y brillo al cabello.', 'Cabello', 70.00, 60),
  ('Limpieza facial profunda', 'Limpieza, exfoliación y mascarilla para renovar tu piel.', 'Rostro', 90.00, 60),
  ('Maquillaje social', 'Maquillaje profesional para eventos y sesiones de fotos.', 'Maquillaje', 120.00, 75);

INSERT INTO empleados (nombre, apellido, telefono, especialidad) VALUES
  ('Camila', 'Rojas', '900000001', 'Manicure y pedicure'),
  ('Valeria', 'Quispe', '900000002', 'Cortes y peinados'),
  ('Lucía', 'Mendoza', '900000003', 'Maquillaje y tratamientos faciales'),
  ('Daniela', 'Flores', '900000004', 'Tratamientos capilares');

-- Horario de lunes (1) a sábado (6), de 9:00 a 18:00, para cada empleado
INSERT INTO horarios (empleado_id, dia_semana, hora_inicio, hora_fin)
SELECT e.id, d.dia, '09:00:00', '18:00:00'
FROM empleados e
CROSS JOIN (
  SELECT 1 AS dia UNION SELECT 2 UNION SELECT 3
  UNION SELECT 4 UNION SELECT 5 UNION SELECT 6
) d;

-- NOTA: el usuario administrador se crea en la Fase 5, cuando
-- podamos cifrar su contraseña con bcrypt.