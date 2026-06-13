package com.spring.qrmenu.restaurant_ordering_system.service.implementation;

import com.spring.qrmenu.restaurant_ordering_system.config.CustomUserDetails;
import com.spring.qrmenu.restaurant_ordering_system.entity.User;
import com.spring.qrmenu.restaurant_ordering_system.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Transactional
public class CustomUserDetailsService implements UserDetailsService  {

    private final UserRepository userRepository;

//    @NonNull
    @Override
    public UserDetails loadUserByUsername (String email) throws UsernameNotFoundException {

        User user = userRepository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User Not Found"));

        if (user.getRestaurant() != null) {
            user.getRestaurant().getId();
        }
        return new CustomUserDetails(user);
    }


}
