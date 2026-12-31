-- Ensure target database exists and enforces utf8mb4_unicode_ci charset & collation
CREATE DATABASE IF NOT EXISTS `nvs_portfolio` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
ALTER DATABASE CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
