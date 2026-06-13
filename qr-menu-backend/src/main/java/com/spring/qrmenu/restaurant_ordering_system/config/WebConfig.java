//package com.spring.qrmenu.restaurant_ordering_system.config;
//
//import org.springframework.context.annotation.Configuration;
//import org.springframework.web.servlet.config.annotation.CorsRegistry;
//import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
//
//@Configuration
//public class WebConfig implements WebMvcConfigurer {
//
//
//    //    public WebMvcConfigurer corsConfigurer() {
////        return new WebMvcConfigurer() {
////            public void addCorsMappings(CorsRegistry registry) {
////                registry.addMapping("/**") // Allow all endpoints
////                        .allowedOrigins("http://localhost:5173") // Your Frontend URL
////                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // Allow these methods
////                        .allowedHeaders("*") // Allow all headers
////                        .allowCredentials(true); // Allow cookies/auth headers if needed
////            }
////        };
////    }
//    @Override
//    public void addCorsMappings(CorsRegistry registry) {
//        registry.addMapping("/**")
//                .allowedOriginPatterns("*") // Use this for all origins with credentials
//                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
//                .allowedHeaders("*")
//                .allowCredentials(true);
//    }
//}
