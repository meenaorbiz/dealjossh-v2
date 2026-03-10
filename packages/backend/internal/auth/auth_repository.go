package auth

import (
	"database/sql"
	"log"
	_ "github.com/mattn/go-sqlite3"
)

type AuthRepository struct {
	db *sql.DB
}

func NewAuthRepository(dbPath string) *AuthRepository {
	db, err := sql.Open("sqlite3", dbPath)
	if err != nil {
		log.Fatal(err)
	}
	// Setup user table with store context
	db.Exec(`CREATE TABLE IF NOT EXISTS users (
		mobile TEXT PRIMARY KEY, 
		store_name TEXT,
		otp TEXT, 
		is_verified INTEGER DEFAULT 0
	)`)
	return &AuthRepository{db: db}
}

func (r *AuthRepository) UpsertUser(mobile, otp string) error {
	_, err := r.db.Exec(`INSERT INTO users (mobile, otp) VALUES (?, ?) 
		ON CONFLICT(mobile) DO UPDATE SET otp=excluded.otp`, mobile, otp)
	return err
}

func (r *AuthRepository) GetOTP(mobile string) (string, error) {
	var otp string
	err := r.db.QueryRow("SELECT otp FROM users WHERE mobile=?", mobile).Scan(&otp)
	return otp, err
}