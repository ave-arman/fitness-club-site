-- Fitness Club Database Schema

CREATE DATABASE IF NOT EXISTS fitness_club;
USE fitness_club;

-- Users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  membership_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Memberships table
CREATE TABLE memberships (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  duration_months INT NOT NULL,
  features JSON,
  is_popular BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Services table
CREATE TABLE services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category ENUM('gym', 'group', 'personal', 'spa') NOT NULL,
  price DECIMAL(10, 2),
  duration_minutes INT,
  max_participants INT,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Branches table
CREATE TABLE branches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(500) NOT NULL,
  phone VARCHAR(20),
  email VARCHAR(255),
  working_hours VARCHAR(255),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  features JSON,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Blog posts table
CREATE TABLE blog_posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  category VARCHAR(100),
  author VARCHAR(255),
  image_url VARCHAR(500),
  tags JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Bookings table
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  service_id INT NOT NULL,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

-- Contact form submissions table
CREATE TABLE contact_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  service VARCHAR(255),
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'responded') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data

-- Sample memberships
INSERT INTO memberships (name, description, price, duration_months, features, is_popular) VALUES
('Базовый', 'Доступ к тренажерному залу и групповым занятиям', 2990.00, 1, '["Тренажерный зал", "Групповые занятия", "Раздевалки и душ"]', FALSE),
('Премиум', 'Полный доступ ко всем услугам клуба', 4990.00, 1, '["Тренажерный зал", "Групповые занятия", "2 персональные тренировки", "SPA услуги", "Раздевалки и душ"]', TRUE),
('Семейный', 'Абонемент для всей семьи', 6990.00, 1, '["Для 2 человек", "Тренажерный зал", "Групповые занятия", "1 персональная тренировка", "Раздевалки и душ"]', FALSE);

-- Sample services
INSERT INTO services (name, description, category, price, duration_minutes, max_participants, image_url) VALUES
('Тренажерный зал', 'Современное оборудование для силовых тренировок', 'gym', NULL, NULL, NULL, '/assets/images/service-gym.jpg'),
('Йога и растяжка', 'Групповые занятия йогой для всех уровней', 'group', 500.00, 60, 15, '/assets/images/service-yoga.jpg'),
('Пилатес', 'Система упражнений для укрепления кора', 'group', 600.00, 60, 12, '/assets/images/service-pilates.jpg'),
('Персональный тренер', 'Индивидуальные программы тренировок', 'personal', 2000.00, 60, 1, '/assets/images/service-personal.jpg'),
('Кардиотренировки', 'Групповые занятия для улучшения выносливости', 'group', 400.00, 45, 20, '/assets/images/service-cardio.jpg'),
('Массаж', 'Профессиональный массаж для восстановления', 'spa', 1500.00, 60, 1, '/assets/images/service-massage.jpg');

-- Sample branches
INSERT INTO branches (name, address, phone, email, working_hours, latitude, longitude, features, image_url) VALUES
('Центральный филиал', 'Москва, ул. Тверская, 15', '+7 (495) 123-45-67', 'central@sportlife.ru', 'Пн-Вс: 6:00 - 23:00', 55.755826, 37.617300, '["Тренажерный зал", "Групповые занятия", "SPA"]', '/assets/images/branch1.jpg'),
('Северный филиал', 'Москва, пр. Мира, 45', '+7 (495) 123-45-68', 'north@sportlife.ru', 'Пн-Вс: 7:00 - 22:00', 55.755826, 37.617300, '["Тренажерный зал", "Групповые занятия", "Бассейн"]', '/assets/images/branch2.jpg'),
('Южный филиал', 'Москва, ул. Ленинский пр., 78', '+7 (495) 123-45-69', 'south@sportlife.ru', 'Пн-Вс: 6:30 - 23:30', 55.755826, 37.617300, '["Тренажерный зал", "Групповые занятия", "SPA", "Бассейн"]', '/assets/images/branch3.jpg'),
('Западный филиал', 'Москва, ул. Крылатская, 12', '+7 (495) 123-45-70', 'west@sportlife.ru', 'Пн-Вс: 6:00 - 22:00', 55.755826, 37.617300, '["Тренажерный зал", "Групповые занятия"]', '/assets/images/branch4.jpg');

-- Sample blog posts
INSERT INTO blog_posts (title, content, excerpt, category, author, image_url, tags) VALUES
('Как правильно составить программу тренировок для начинающих', 'Начинающим спортсменам важно правильно подойти к составлению тренировочной программы...', 'Начинающим спортсменам важно правильно подойти к составлению тренировочной программы. В этой статье мы расскажем о базовых принципах...', 'fitness', 'Алексей Иванов', '/assets/images/blog1.jpg', '["тренировки", "начинающие", "программа"]'),
('Белки, жиры, углеводы: как правильно сбалансировать рацион', 'Правильное питание - основа здорового образа жизни...', 'Правильное питание - основа здорового образа жизни. Узнайте, как правильно распределить макронутриенты в вашем рационе...', 'nutrition', 'Мария Петрова', '/assets/images/blog2.jpg', '["питание", "белки", "углеводы"]'),
('Почему важно делать разминку перед тренировкой', 'Разминка - обязательная часть любой тренировки...', 'Разминка - обязательная часть любой тренировки. Она помогает подготовить тело к нагрузке и предотвратить травмы...', 'health', 'Дмитрий Сидоров', '/assets/images/blog3.jpg', '["разминка", "безопасность", "тренировка"]');

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_service_id ON bookings(service_id);
CREATE INDEX idx_bookings_date ON bookings(booking_date);
CREATE INDEX idx_blog_posts_category ON blog_posts(category);
CREATE INDEX idx_blog_posts_created_at ON blog_posts(created_at);
