package com.spring.qrmenu.restaurant_ordering_system.service.implementation;

import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.ForgotPasswordDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.LoginRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.LoginResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.SignUpRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.User;
import com.spring.qrmenu.restaurant_ordering_system.entity.UserToken;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.Role;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.TokenType;
import com.spring.qrmenu.restaurant_ordering_system.error.BadCredentialsException;
import com.spring.qrmenu.restaurant_ordering_system.error.BadRequestException;
import com.spring.qrmenu.restaurant_ordering_system.error.DuplicateResourceException;
import com.spring.qrmenu.restaurant_ordering_system.error.ResourceNotFoundException;
import com.spring.qrmenu.restaurant_ordering_system.repository.UserRepository;
import com.spring.qrmenu.restaurant_ordering_system.repository.UserTokenRepository;
import com.spring.qrmenu.restaurant_ordering_system.security.JWTUtil;
import com.spring.qrmenu.restaurant_ordering_system.service.AuthService;
import com.spring.qrmenu.restaurant_ordering_system.service.EmailService;
import jakarta.mail.MessagingException;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Getter
@Setter
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepo;
    private final AuthenticationManager authenticationManager;
    private final JWTUtil jWTUtil;
    private final PasswordEncoder passwordEncoder;
    private final UserTokenRepository userTokenRepository;
    private final EmailService emailService;

    @Transactional
    public void signUp(SignUpRequestDto requestDto) throws MessagingException {

        User existingUser = userRepo.findByEmail(requestDto.getEmail()).orElse(null);

        if (existingUser != null) {
            if (Boolean.TRUE.equals(existingUser.getIsVerified())) {
                throw new DuplicateResourceException("User Already exists with this email : " + requestDto.getEmail());
            }

            // Update unverified user
            existingUser.setUsername(requestDto.getUsername());
            existingUser.setPassword(passwordEncoder.encode(requestDto.getPassword()));

            // delete old token and send new one
            userTokenRepository.deleteByUserAndTokenType(existingUser, TokenType.EMAIL_VERIFICATION);
            userRepo.save(existingUser);

            // send new token
            createAndSendTokenEmail(existingUser, TokenType.EMAIL_VERIFICATION);

            // try {
            // } catch (DataIntegrityViolationException ex) {
            // throw new DuplicateResourceException("Email already exists");
            // }

        } else {

            // create new user
            User user = User.builder()
                    .username(requestDto.getUsername())
                    .email(requestDto.getEmail())
                    .password(passwordEncoder.encode(requestDto.getPassword()))
                    .role(Role.OWNER)
                    .isVerified(false)
                    .isDeleted(false)
                    .build();

            try {
                User savedUser = userRepo.save(user);
            } catch (DataIntegrityViolationException ex) {
                throw new DuplicateResourceException("Email already exists");
            }

            createAndSendTokenEmail(user, TokenType.EMAIL_VERIFICATION);

        }
    }

    private void createAndSendTokenEmail(User user, TokenType tokenType) throws MessagingException {
        String token = UUID.randomUUID().toString();

        UserToken userToken = UserToken.builder()
                .token(token)
                .tokenType(tokenType)
                .user(user)
                .expiryDate(LocalDateTime.now().plusMinutes(15))
                .build();

        userTokenRepository.save(userToken);

        if (tokenType.equals(TokenType.EMAIL_VERIFICATION)) {

            String verificationLink = "http://localhost:5173/auth/email-verify/?token=" + token;
            Map<String, Object> variables = new HashMap<>();

            variables.put("username", user.getUsername());
            variables.put("verificationUrl", verificationLink);
            System.out.println("Token here" + token);

            emailService.sendVerificationMail(user.getEmail(), "Verify Your Email", "verificationEmail", variables);

        } else if (tokenType.equals(TokenType.PASSWORD_RESET)) {

            String passwordResetLink = "http://localhost:5173/auth/reset-password/?token=" + token;
            Map<String, Object> variables = new HashMap<>();

            variables.put("username", user.getUsername());
            variables.put("resetPasswordUrl", passwordResetLink);

            emailService.sendVerificationMail(user.getEmail(), "Verify Your Email", "passwordReset", variables);
        }

    }

    @Override
    public LoginResponseDto login(LoginRequestDto requestDto) {

        User user = userRepo.findByEmail(requestDto.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found "));

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(requestDto.getEmail(), requestDto.getPassword()));

        String token = jWTUtil.generateToken(user);

        return LoginResponseDto.builder().role(user.getRole()).token(token).email(requestDto.getEmail()).type("Bearer")
                .build();
    }

    @Override
    @Transactional
    public void verifyEmail(String token)   {
        UserToken userToken = userTokenRepository.findByTokenAndTokenType(token, TokenType.EMAIL_VERIFICATION)
                .orElseThrow(() -> new ResourceNotFoundException("Invalid Verification Token"));

        if (userToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Verification token Expire");
        }

        User user = userToken.getUser();
        if (Boolean.TRUE.equals(user.getIsVerified())) {
            throw new BadRequestException("User Already Verified");
        }

        user.setIsVerified(true);
        userRepo.save(user);

        userTokenRepository.delete(userToken);
    }

    public void forgotPassword(String email) throws MessagingException {

        User userExist = userRepo.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("User Not found with email " + email));
        createAndSendTokenEmail(userExist , TokenType.PASSWORD_RESET);

    }

    public void resetPassword(ForgotPasswordDto forgotPasswordDto) {
        UserToken userToken = userTokenRepository.findByTokenAndTokenType(forgotPasswordDto.getToken() , TokenType.PASSWORD_RESET).orElseThrow(()->new ResourceNotFoundException("Invalid Token"));

        if(userToken.getExpiryDate().isBefore(LocalDateTime.now())){
            throw new BadRequestException("Token Expire , Try again ");
        }

        User user = userRepo.findById(userToken.getUser().getId()).orElseThrow(()->new ResourceNotFoundException("User Not Found , Try again"));
        user.setPassword(passwordEncoder.encode(forgotPasswordDto.getPassword()));
        userRepo.save(user);
    }
}
