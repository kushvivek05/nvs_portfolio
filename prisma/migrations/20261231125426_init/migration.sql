-- CreateTable
CREATE TABLE `theme_configs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(64) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `description` VARCHAR(255) NOT NULL,
    `mode` ENUM('light', 'dark') NOT NULL DEFAULT 'light',
    `tokens` JSON NOT NULL,
    `is_default` BOOLEAN NOT NULL DEFAULT false,
    `enabled` BOOLEAN NOT NULL DEFAULT true,
    `display_order` INTEGER NOT NULL DEFAULT 0,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `theme_configs_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `site_settings` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `company_name` VARCHAR(80) NOT NULL,
    `company_subtitle` VARCHAR(40) NOT NULL,
    `tagline` VARCHAR(255) NOT NULL,
    `description` TEXT NOT NULL,
    `email` VARCHAR(160) NOT NULL,
    `location` VARCHAR(120) NOT NULL,
    `availability` VARCHAR(120) NOT NULL,
    `response_sla` VARCHAR(80) NOT NULL,
    `active_theme_slug` VARCHAR(64) NOT NULL,
    `allow_theme_switch` BOOLEAN NOT NULL DEFAULT true,
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `projects` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(96) NOT NULL,
    `title` VARCHAR(140) NOT NULL,
    `tagline` VARCHAR(255) NOT NULL,
    `summary` TEXT NOT NULL,
    `primary_category` VARCHAR(64) NOT NULL,
    `categories` JSON NOT NULL,
    `year` VARCHAR(16) NOT NULL,
    `timeline` VARCHAR(48) NOT NULL,
    `client` VARCHAR(120) NOT NULL,
    `featured` BOOLEAN NOT NULL DEFAULT true,
    `published` BOOLEAN NOT NULL DEFAULT true,
    `display_order` INTEGER NOT NULL DEFAULT 0,
    `cover_image` VARCHAR(255) NOT NULL,
    `highlight_pills` JSON NOT NULL,
    `metrics` JSON NOT NULL,
    `tech_stack` JSON NOT NULL,
    `deliverables` JSON NOT NULL,
    `challenge` TEXT NOT NULL,
    `solution` TEXT NOT NULL,
    `architecture_highlights` JSON NOT NULL,
    `live_url` VARCHAR(255) NULL,
    `github_url` VARCHAR(255) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `projects_slug_key`(`slug`),
    INDEX `projects_published_display_order_idx`(`published`, `display_order`),
    INDEX `projects_featured_idx`(`featured`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `services` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(64) NOT NULL,
    `title` VARCHAR(120) NOT NULL,
    `description` TEXT NOT NULL,
    `icon` VARCHAR(40) NOT NULL,
    `deliverables` JSON NOT NULL,
    `display_order` INTEGER NOT NULL DEFAULT 0,
    `active` BOOLEAN NOT NULL DEFAULT true,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `services_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `testimonials` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `author` VARCHAR(120) NOT NULL,
    `role` VARCHAR(120) NOT NULL,
    `company` VARCHAR(120) NOT NULL,
    `quote` TEXT NOT NULL,
    `outcome` VARCHAR(120) NOT NULL,
    `display_order` INTEGER NOT NULL DEFAULT 0,
    `published` BOOLEAN NOT NULL DEFAULT true,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `inquiries` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(120) NOT NULL,
    `email` VARCHAR(160) NOT NULL,
    `company` VARCHAR(140) NULL,
    `project_types` JSON NOT NULL,
    `budget_range` VARCHAR(64) NOT NULL,
    `brief` TEXT NOT NULL,
    `status` ENUM('NEW', 'REVIEWED', 'ARCHIVED') NOT NULL DEFAULT 'NEW',
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `inquiries_status_created_at_idx`(`status`, `created_at`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
