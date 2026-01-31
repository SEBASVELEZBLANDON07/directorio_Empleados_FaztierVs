CREATE DATABASE  IF NOT EXISTS `techdev` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `techdev`;
-- MySQL dump 10.13  Distrib 8.0.32, for Win64 (x86_64)
--
-- Host: localhost    Database: techdev
-- ------------------------------------------------------
-- Server version	8.1.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `empleados`
--

DROP TABLE IF EXISTS `empleados`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `empleados` (
  `id_empleado` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `edad` int NOT NULL,
  `pais` varchar(100) NOT NULL,
  `cargo` varchar(100) NOT NULL,
  `anios` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `id_tipo_empleado` int NOT NULL,
  PRIMARY KEY (`id_empleado`),
  UNIQUE KEY `email` (`email`),
  KEY `fk_empleado_tipo` (`id_tipo_empleado`),
  CONSTRAINT `fk_empleado_tipo` FOREIGN KEY (`id_tipo_empleado`) REFERENCES `tipo_empleado` (`id_tipo_empleado`)
) ENGINE=InnoDB AUTO_INCREMENT=44 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `empleados`
--

LOCK TABLES `empleados` WRITE;
/*!40000 ALTER TABLE `empleados` DISABLE KEYS */;
INSERT INTO `empleados` VALUES (3,'Sebastian Velez Blandon ','blandonvelezsebastian@gmail.com',23,'México','Lider de Proyectos',3,'2026-01-31 02:30:11',7),(4,'Carlos Pérez','carlos.perez@techdev.com',30,'Colombia','Java Senior',6,'2026-01-31 02:58:22',1),(5,'Laura Gómez','laura.gomez@techdev.com',26,'Colombia','Node.js Junior',2,'2026-01-31 02:58:22',1),(6,'Andrés Martínez','andres.martinez@techdev.com',29,'México','React Developer',4,'2026-01-31 02:58:22',2),(7,'Sofía Ramírez','sofia.ramirez@techdev.com',25,'Chile','UI Specialist',2,'2026-01-31 02:58:22',2),(8,'Juan Torres','juan.torres@techdev.com',32,'Colombia','Full Stack Senior',8,'2026-01-31 02:58:22',3),(9,'María López','maria.lopez@techdev.com',27,'Perú','Full Stack Junior',3,'2026-01-31 02:58:22',3),(10,'Pedro Sánchez','pedro.sanchez@techdev.com',35,'Argentina','DBA Oracle Senior',10,'2026-01-31 02:58:22',4),(11,'Natalia Ríos','natalia.rios@techdev.com',31,'Colombia','DBA MySQL',7,'2026-01-31 02:58:22',4),(12,'Diego Fernández','diego.fernandez@techdev.com',34,'España','AWS DevOps Engineer',9,'2026-01-31 02:58:22',5),(13,'Camila Vega','camila.vega@techdev.com',28,'Colombia','CI/CD Specialist',5,'2026-01-31 02:58:22',5),(14,'Ricardo Morales','ricardo.morales@techdev.com',33,'México','Data Scientist',8,'2026-01-31 02:58:22',6),(15,'Paula Herrera','paula.herrera@techdev.com',26,'Colombia','Data Analyst Junior',2,'2026-01-31 02:58:22',6),(16,'Fernando Castro','fernando.castro@techdev.com',38,'Colombia','Software Architect Lead',14,'2026-01-31 02:58:22',7),(17,'Valentina Cruz','valentina.cruz@techdev.com',29,'Chile','Solution Architect',6,'2026-01-31 02:58:22',7),(19,'Diana Méndez','diana.mendez@techdev.com',24,'Colombia','QA Manual Tester',1,'2026-01-31 02:58:22',8),(20,'Óscar Pineda','oscar.pineda@techdev.com',36,'Colombia','Soporte Nivel 3',11,'2026-01-31 02:58:22',9),(21,'Lucía Torres','lucia.torres@techdev.com',28,'México','Soporte Aplicaciones',5,'2026-01-31 02:58:22',9),(22,'Hernán Salazar','hernan.salazar@techdev.com',40,'Colombia','Project Manager Senior',15,'2026-01-31 02:58:22',10),(23,'Juliana Ortiz','juliana.ortiz@techdev.com',34,'Colombia','Scrum Master',8,'2026-01-31 02:58:22',10);
/*!40000 ALTER TABLE `empleados` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-01-30 23:24:13
