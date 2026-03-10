package auth

import (
	"crypto/rand"
	"io"
)

type AuthService struct {
	repo *AuthRepository
}

func NewAuthService(repo *AuthRepository) *AuthService {
	return &AuthService{repo: repo}
}

func (s *AuthService) RequestOTP(mobile string) (string, error) {
	otp := generateOTP(6)
	err := s.repo.UpsertUser(mobile, otp)
	return otp, err
}

func (s *AuthService) VerifyOTP(mobile, inputOTP string) (bool, error) {
	savedOTP, err := s.repo.GetOTP(mobile)
	if err != nil {
		return false, err
	}
	return savedOTP == inputOTP, nil
}

func generateOTP(max int) string {
	var table = [...]byte{'1', '2', '3', '4', '5', '6', '7', '8', '9', '0'}
	b := make([]byte, max)
	io.ReadAtLeast(rand.Reader, b, max)
	for i := 0; i < len(b); i++ {
		b[i] = table[int(b[i])%len(table)]
	}
	return string(b)
}
