-- 1. Insert Restaurants
INSERT INTO restaurant (id, restaurant_name, email, address, created_at)
VALUES (1, 'Spicy Bites', 'info@spicybites.com', '123 Main St, Food City', NOW());

INSERT INTO restaurant (id, restaurant_name, email, address, created_at)
VALUES (2, 'Pasta Paradise', 'contact@pastaparadise.com', '456 Olive Ave, Tasty Town', NOW());

-- 2. Insert Users (Owners of the restaurants)
-- Assuming passwords happen to be hashed or plain text for dev/test. Using 'password' for simplicity or a placeholder hash.
-- user table name is `user` by default in Spring Boot + MySQL unless reserved. safely quoting `user` might be needed if it fails, but standard spring boot often maps to `user` without quotes in generated DDL.
-- However, User is a reserved keyword in SQL. Hibernate usually quotes it or you should use a different name.
-- Since I can't change the Java code right now, I will try to use `user` (backticks for MySQL safety).
INSERT INTO user (id, username, email, password, is_verified, is_deleted, role, restaurant_id, created_at)
VALUES (1, 'spicy_owner', 'owner@spicybites.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOcd7Qa8q.e2a', true, false, 'OWNER', 1, NOW());
-- Password is 'password' encoded with BCrypt (common default), or just 'password' if no encoder.

INSERT INTO user (id, username, email, password, is_verified, is_deleted, role, restaurant_id, created_at)
VALUES (2, 'pasta_owner', 'owner@pastaparadise.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOcd7Qa8q.e2a', true, false, 'OWNER', 2, NOW());

-- 3. Insert Categories
INSERT INTO category (id, restaurant_id, category_name, description, created_at, updated_at)
VALUES (1, 1, 'Starters', 'Delicious appetizers to start your meal', NOW(), NOW());

INSERT INTO category (id, restaurant_id, category_name, description, created_at, updated_at)
VALUES (2, 1, 'Main Course', 'Hearty meals for everyone', NOW(), NOW());

INSERT INTO category (id, restaurant_id, category_name, description, created_at, updated_at)
VALUES (3, 2, 'Pasta', 'Authentic Italian Pasta', NOW(), NOW());

-- 4. Insert Menu Items
-- Images are random placeholders
INSERT INTO menu_item (id, restaurant_id, category_id, item_name, price,description ,meal_type , image_url, is_available, created_at, updated_at)
VALUES (1, 1, 1, 'Spring Rolls', 5.99, 'djbcSDSKCC','VEG' , 'https://images.unsplash.com/photo-1544025162-d76690b6d012?w=500&auto=format&fit=crop&q=60', true, NOW(), NOW());

INSERT INTO menu_item (id, restaurant_id, category_id, item_name, price, description ,meal_type ,image_url, is_available, created_at, updated_at)
VALUES (2, 1, 1, 'Garlic Bread', 4.50, 'ugjksbdvknsd' ,'NON_VEG' , 'https://images.unsplash.com/photo-1573140247632-f84660f67627?w=500&auto=format&fit=crop&q=60', true, NOW(), NOW());

INSERT INTO menu_item (id, restaurant_id, category_id, item_name, price, description ,meal_type , image_url , is_available, created_at, updated_at)
VALUES (3, 1, 2, 'Spicy Chicken Curry', 12.99, 'djbcSDSKCC' ,  'VEG','https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=60', true, NOW(), NOW());

INSERT INTO menu_item (id, restaurant_id, category_id, item_name, price, description ,meal_type ,image_url, is_available, created_at, updated_at)
VALUES (4, 2, 3, 'Carbonara', 14.00, 'djbcSDSKCC','VEG','https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&auto=format&fit=crop&q=60', true, NOW(), NOW());

INSERT INTO menu_item (id, restaurant_id, category_id, item_name, price, description ,meal_type , image_url, is_available, created_at, updated_at)
VALUES (5, 2, 3, 'Pesto Pasta', 13.50,'djbcSDSKCC','VEG', 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&auto=format&fit=crop&q=60', false, NOW(), NOW());
--
-- -- 5. Insert QR Codes
-- INSERT INTO qr_code (id, restaurant_id, qr_type, menu_url, created_at , qrCodeUrl)
-- VALUES (1, 1, 'TABLE', 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://spicybites.com/menu/1', NOW());
--
-- INSERT INTO qr_code (id, restaurant_id, qr_type, menu_url, created_at)
-- VALUES (2, 1, 'TABLE', 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://spicybites.com/menu/2', NOW());
--
-- INSERT INTO qr_code (id, restaurant_id, qr_type, menu_url, created_at)
-- VALUES (3, 2, 'TABLE', 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://pastaparadise.com/menu/T1', NOW());
--
-- -- 6. Insert Restaurant Tables
-- INSERT INTO restaurant_table (id, restaurant_id, table_number, is_active, qr_code_id)
-- VALUES (1, 1, 'Table 1', true, 1);
--
-- INSERT INTO restaurant_table (id, restaurant_id, table_number, is_active, qr_code_id)
-- VALUES (2, 1, 'Table 2', true, 2);
--
-- INSERT INTO restaurant_table (id, restaurant_id, table_number, is_active, qr_code_id)
-- VALUES (3, 2, 'T1', true, 3);
--
-- -- 7. Insert Orders
-- INSERT INTO `restaurant_order` (id, restaurant_id, table_id, status, created_at)
-- VALUES (1, 1, 1, 'PLACED', NOW());
--
-- INSERT INTO `restaurant_order` (id, restaurant_id, table_id, status, created_at)
-- VALUES (2, 2, 3, 'COMPLETED', NOW());
--
-- -- 8. Insert Order Items
-- INSERT INTO order_item (id, order_id, menu_item_id, quantity, price_snapshot, total_item_amount, description)
-- VALUES (1, 1, 1, 2, 5.99, 11.98, 'Extra sauce');
--
-- INSERT INTO order_item (id, order_id, menu_item_id, quantity, price_snapshot, total_item_amount, description)
-- VALUES (2, 1, 3, 1, 12.99, 12.99, 'No cilantro');
--
-- INSERT INTO order_item (id, order_id, menu_item_id, quantity, price_snapshot, total_item_amount, description)
-- VALUES (3, 2, 4, 1, 14.00, 14.00, '');
