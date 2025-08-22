/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

CREATE DATABASE IF NOT EXISTS `conquito` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */;
USE `conquito`;

CREATE TABLE IF NOT EXISTS `adjuntos_persona` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `photo_url` varchar(255) NOT NULL,
  `persona_id` bigint(20) unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `persona_id` (`persona_id`),
  CONSTRAINT `adjuntos_persona_ibfk_1` FOREIGN KEY (`persona_id`) REFERENCES `personas` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `adjuntos_persona` (`id`, `photo_url`, `persona_id`) VALUES
	(1, 'uploads\\personas\\1\\photo_url - REG-GTH-22_Solicitud_de_vacaciones_permiso_V1_0-1__2_.pdf', 1),
	(2, 'uploads\\personas\\3\\photo_url - SOC_Analyst___Cybrary.pdf', 3),
	(3, 'uploads\\personas\\3\\photo_url - Diana_F__Barrera__G.pdf', 3),
	(11, 'uploads\\personas\\4\\photo_url - 001-SkillFront-Entrepreneur-Program-Foundations-Of-Business-And-Entrepreneurship.pdf', 4);

CREATE TABLE IF NOT EXISTS `personas` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `birth_date` date NOT NULL,
  `age` int(11) NOT NULL,
  `profession` bigint(20) unsigned NOT NULL DEFAULT 0,
  `address` varchar(255) NOT NULL,
  `phone` varchar(15) NOT NULL DEFAULT '0',
  `photo_url` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `personas` (`id`, `first_name`, `last_name`, `birth_date`, `age`, `profession`, `address`, `phone`, `photo_url`, `created_at`, `updated_at`) VALUES
	(1, 'Jane', 'Doe', '1990-05-15', 35, 3, '123 Main St, Anytown', '555', 'jane_doe.jpg', '2025-08-22 01:37:27', '2025-08-22 05:26:00'),
	(2, 'Perceval', 'Leclerc', '1994-05-16', 28, 1, '567 Interlagos, Monaco', '2346784', 'charles.jpg', '2025-08-22 04:16:37', '2025-08-22 05:25:40'),
	(3, 'SCARLETH AZUCENA', 'BARRERA PESANTEZ', '1984-05-27', 41, 2, 'Centro histórico', '2512545', 'Holaaa.pdf', '2025-08-22 04:43:23', '2025-08-22 05:44:40'),
	(4, 'George ', 'Rusell', '2004-10-02', 20, 4, 'New York', '2512545', 'Mercedes.png', '2025-08-22 05:30:39', '2025-08-22 05:42:09');

CREATE TABLE IF NOT EXISTS `tipo_profesion` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `tipo_profesion` (`id`, `nombre`) VALUES
	(1, 'Ingeniero'),
	(2, 'Médico'),
	(3, 'Abogado'),
	(4, 'Profesor');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
