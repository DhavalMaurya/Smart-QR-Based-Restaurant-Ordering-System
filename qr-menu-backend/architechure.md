# Restaurant Ordering System Architecture

## Overview
This is a QR-based Smart Restaurant Ordering and Menu Management System built with Spring Boot 4.0.2 and Java 17. The backend exposes REST APIs for restaurant owners to manage restaurants, categories, menu items, tables, and QR codes, while providing public menu access for customers.

## Technologies Used
- Backend: Spring Boot 4.0.2, Java 17
- ORM: Spring Data JPA with Hibernate
- Database: MySQL
- Security: Spring Security + JWT
- Email: Spring Mail + Thymeleaf
- Image storage: Cloudinary
- QR generation: ZXing
- Build: Maven
- Utilities: Lombok, BCryptPasswordEncoder

## Project Structure
- `controller/` - REST controllers handling HTTP requests
- `service/` - service interfaces
- `service/implementation/` - business logic implementations
- `repository/` - Spring Data JPA repositories
- `entity/` - JPA entity models
- `dto/` - request/response DTOs
- `config/` - security and application config
- `security/` - JWT utilities and filters
- `resources/` - app settings, email templates, SQL data

## Core System Architecture
The app uses a layered architecture:
- Controller layer maps endpoints and response wrappers
- Service layer contains transactional business logic and validation
- Repository layer performs database operations
- Entity layer defines relationships and persistence mapping
- DTO layer decouples API contracts from entities

Security and context propagation use JWT tokens. Authenticated user details are stored in `CustomUserDetails`, which provides the current `restaurantId` and role.

## Database Design

### Entity Summary
#### User
- Fields: `id`, `username`, `email`, `password`, `isVerified`, `isDeleted`, `role`
- Relation: One-to-one with `Restaurant`
- Role values: `SUPER_ADMIN`, `OWNER`

#### Restaurant
- Fields: `id`, `email`, `restaurantName`, `address`, `createdAt`
- Relation: One-to-one with `User`
- Relation: One-to-many with `Category`, `RestaurantTable`, `QrCode`

#### Category
- Fields: `id`, `categoryName`, `description`, `createdAt`, `updatedAt`
- Relation: Many-to-one with `Restaurant`
- Relation: One-to-many with `MenuItem`
- Unique constraint: `(restaurant_id, category_name)`

#### MenuItem
- Fields: `id`, `itemName`, `price`, `imageUrl`, `description`, `mealType`, `isAvailable`, `createdAt`, `updatedAt`
- Relation: Many-to-one with `Restaurant` and `Category`
- Unique constraint: `(restaurant_id, item_name)`
- Meal types: `VEG`, `NON_VEG`

#### RestaurantTable
- Fields: `id`, `tableNumber`, `isActive`
- Relation: Many-to-one with `Restaurant`
- Relation: One-to-one with `QrCode`
- Unique constraint: `(restaurant_id, table_number)`

#### QrCode
- Fields: `id`, `qrType`, `menuUrl`, `qrCodeUrl`
- Relation: Many-to-one with `Restaurant`
- Relation: One-to-one with `RestaurantTable`
- QR types: `TABLE`, `TAKEAWAY`

#### TableSession
- Fields: `id`, `status`, `createdAt`, `updatedAt`
- Relation: Many-to-one with `Restaurant` and `RestaurantTable`
- Relation: Many-to-many with `GuestUser`
- Status: `ACTIVE`, `CLOSED`

#### GuestUser
- Fields: `id`, `guestId`, `displayName`, `createdAt`, `updatedAt`
- Relation: Many-to-one with `Restaurant`
- Relation: Many-to-many with `TableSession`

#### MenuCart
- Fields: `id`, `isCheckedOut`, `createdAt`, `updatedAt`
- Relation: One-to-one with `TableSession`
- Relation: One-to-many with `CartItem`

#### CartItem
- Fields: `id`, `quantity`, `priceSnapshot`, `totalItemAmount`, `description`
- Relation: Many-to-one with `MenuCart`, `MenuItem`, `GuestUser`

#### RestaurantOrder
- Fields: `id`, `status`, `createdAt`
- Relation: Many-to-one with `Restaurant`, `RestaurantTable`, `TableSession`
- Relation: One-to-many with `OrderItem`
- Status values: `PLACED`, `PREPARING`, `COMPLETED`, `CANCELLED`, `READY`

#### OrderItem
- Fields: `id`, `quantity`, `priceSnapshot`, `totalItemAmount`, `description`
- Relation: Many-to-one with `RestaurantOrder`, `MenuItem`

#### UserToken / EmailVerificationToken
- Fields: `token`, `tokenType`, `expiryDate`
- Used for email verification and password reset

## Security Design
- `SecurityConfig` disables CSRF, enables CORS, and uses stateless JWT security.
- Public access allowed for `/auth/**`, `/public/**`, and `GET /restaurants/menu-item/public/**`.
- `POST /restaurants` requires `OWNER` role.
- All other endpoints require authentication.
- `JWTFilter` extracts Bearer token, validates it, and sets Spring Security authentication.
- `CustomUserDetailsService` loads user and restaurant context from the database.
- `JWTUtil` issues tokens containing `userId`, `role`, and `restaurantId`, valid for 24 hours.

## Service Flows

### AuthService (AuthServiceImpl)
- `signUp`: create or update unverified user, save hashed password, generate email verification token, send email.
- `login`: verify credentials, authenticate via `AuthenticationManager`, generate JWT token.
- `verifyEmail`: validate email verification token, mark user verified, delete token.
- `forgotPassword`: generate password reset token and send via email.
- `resetPassword`: validate reset token, update password with BCrypt.

### EmailService (EmailServiceImpl)
- Renders Thymeleaf templates (`verificationEmail`, `passwordReset`) using template variables.
- Sends MIME HTML email via `JavaMailSender`.

### RestaurantService (RestaurantServiceImpl)
- `createRestaurant`: uses authenticated owner JWT, ensures user does not already own a restaurant, links user and restaurant, saves both, returns restaurant data plus refreshed JWT containing `restaurantId`.

### ProfileService (ProfileServiceImpl)
- `getUserDetailsFromJwt`: reads authenticated user from security context, loads user record, returns user details with restaurant info if available.

### CategoryService (CategoryServiceImpl)
- `createCategory`: uses JWT-authenticated restaurant context, validates category uniqueness, saves category.
- `getAllCategoriesOfRestaurant`: fetches categories for current restaurant.

### MenuItemService (MenuItemServiceImpl)
- `addMenuItem`: uploads image to Cloudinary, validates restaurant and category, creates `MenuItem`, returns DTO.
- `getAllMenuItemOfRestaurant`: lists restaurant items for authenticated owner.
- `getAllMenuItemByCategory`: lists items by category ID.
- `editMenuItem`: updates item fields, changes category if needed, optionally uploads a new image.
- `deleteMenuItem`: deletes by ID.
- `toggleMenuItemAvailability`: flips `isAvailable` boolean.
- `getPublicMenuByRestaurantId`: returns menu items for public customer view.

### RestaurantTableService (RestaurantTableServiceImpl)
- `addTable`: validates restaurant, checks duplicate table, builds `RestaurantTable`, generates dine-in menu URL, generates QR image, saves `QrCode` and table.
- `addTakeaway`: validates restaurant, checks duplicate takeaway QR, generates takeaway menu URL and QR image, saves `QrCode`.
- `deleteTable`: deletes restaurant table by ID.
- `deleteTakeaway`: deletes QR code by ID.
- `getAllRestaurantTable`: returns all tables and associated QR info for current restaurant.
- `getRestaurantTakeaway`: returns takeaway QR for current restaurant if exists.

### QrCodeService (QrCodeServiceImpl)
- `generateDineInUrl`: constructs table menu URL using current tunnel host.
- `generateTakeawayUrl`: constructs takeaway menu URL.
- `generateQrImage`: uses ZXing to build QR PNG, uploads PNG bytes to Cloudinary, returns Cloudinary secure URL.

### TableSessionService (TableSessionServiceImpl)
- `createTableSession`: authenticates owner via JWT, validates restaurant and table ownership, finds or creates `GuestUser`, attaches guest to active session, creates `MenuCart` if no session exists.
- Current controller exposes only stub `POST /table-session`; actual session creation is implemented in service but not exposed in controller.

### MenuCartService (MenuCartServiceImpl)
- `addCartItem`: finds cart, menu item, guest user, merges quantity if cart item exists, saves totals.
- `removeItem`: deletes cart item.
- `decreaseQuantity`: decrements cart item quantity or deletes if quantity reaches zero.
- This service exists even though no cart controller is currently present in the published controller layer.

## DTO and Request Flow Details
- `SignUpRequestDto`: username, email, password
- `LoginRequestDto`: email, password
- `LoginResponseDto`: token, type, email, role
- `CreateRestaurantRequestDto`: email, restaurantName, address
- `CreateRestaurantResponseDto`: id, email, name, address, token
- `AddCategoryRequestDto`: name, description
- `CategoryResponseDto`: id, categoryName, description
- `AddMenuItemRequestDto`: categoryId, itemName, price, description, mealType
- `EditMenuItemRequestDto`: id, itemName, price, mealType, categoryId, description
- `MenuItemDto`: id, itemName, price, mealType, category, description, imageUrl, isAvailable, createdAt
- `RestaurantTableResponseDto`: id, tableNumber, qrCode
- `QrCodeResponseDto`: id, qrType, menuUrl, qrCodeUrl, createdAt
- `AddCartItemRequestDto`: menuItemId, guestUserUid, menuCartId, user, quantity

## Repository Patterns
- `UserRepository`: `findByEmail`, `existsByEmail`
- `UserTokenRepository`: `findByTokenAndTokenType`, `deleteByUserAndTokenType`
- `RestaurantRepository`: standard CRUD
- `CategoryRepository`: `findByRestaurantId`, `existsByRestaurantIdAndCategoryNameIgnoreCase`
- `MenuItemRepository`: `findByRestaurantId`, `findByCategoryId`, `existsByRestaurantIdAndItemNameIgnoreCase`
- `RestaurantTableRepository`: `existsByRestaurantIdAndTableNumber`, `findByRestaurantId`
- `QrCodeRepository`: `existsByRestaurantIdAndQrType`, `findByRestaurantIdAndQrType`
- `TableSessionRepository`: `findByRestaurantAndRestaurantTableAndStatus`
- `CartItemRepository`: `findByMenuCartAndMenuItem`
- `GuestUserRepository`: `findByGuestId`

## Configuration and Environment
- `application.properties` configures MySQL, Gmail SMTP, JPA, and server port.
- `spring.mail` properties are configured for Gmail SMTP with TLS.
- `spring.jpa.hibernate.ddl-auto=update` enables runtime schema updates.
- JWT secret is hardcoded in `JWTUtil` and should be secured before production.

## Email Flow
1. `AuthServiceImpl.signUp` creates user record and stores a token in `UserToken`.
2. `EmailServiceImpl.sendVerificationMail` renders Thymeleaf template using variables.
3. Email is delivered via `JavaMailSender`.
4. `verifyEmail` endpoint validates token and marks the user verified.

## QR Code Flow
1. Owner requests a table or takeaway QR.
2. `QrCodeServiceImpl` generates a menu URL.
3. ZXing creates a QR code PNG in memory.
4. QR image uploads to Cloudinary.
5. `QrCode` record stores the generated `menuUrl` and `qrCodeUrl`.

## Customer/Guest Flow (Planned)
- A restaurant table scan should create or reuse a `TableSession`.
- Guest users based on `guestId` can join sessions.
- A `MenuCart` is created for session ordering.
- `CartItem` records item quantity, price snapshot and total.

## Accuracy Notes and Missing Pieces
- `TableSessionController` is currently empty and not wired to `TableSessionServiceImpl`.
- No dedicated cart controller exists, even though `MenuCartServiceImpl` supports cart operations.
- `RestaurantOrder` / `OrderItem` services and controllers are not present in the current source.
- Some repository interfaces use raw `JpaRepository` without generic typing (`TableSessionRepository`, `GuestUserRepository`).
- `JWTUtil` secret and `Cloudinary` credentials are currently hardcoded or injected; production secrets should be externalized.

## Important Context for Future Models
- Authentication uses JWT tokens containing `restaurantId` and `role`.
- Owners are the primary authenticated users; public menu access is separate.
- Categories and menu items are scoped per restaurant.
- QR codes are generated for dine-in tables and takeaway, with tableNumber included in the menu URL.
- Email verification and password reset flows are implemented with token expiry.
- The app currently supports restaurant setup, menu management, and QR management; order processing and guest/cart APIs are partially present but not fully exposed.

## Summary
This project is a Spring Boot backend for a QR menu restaurant ordering system with:
- secure owner authentication
- restaurant registration
- category and menu management
- image upload via Cloudinary
- QR code generation via ZXing
- email verification and password reset
- session/cart services partially implemented

The current source contains working service implementations for most owner and menu operations, plus the foundational structure for guest/session cart flow.
