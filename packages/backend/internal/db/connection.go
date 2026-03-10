package db

import (
	"database/sql"
	"log"

	// 🔄 MUST BE: modernc.org/sqlite
	_ "modernc.org/sqlite"
)

var Instance *sql.DB

func InitDB(filepath string) {
	var err error

	// 🔄 MUST BE: "sqlite" (not "sqlite3")
	Instance, err = sql.Open("sqlite", filepath)
	if err != nil {
		log.Fatalf("❌ Failed to open database: %v", err)
	}

	_, err = Instance.Exec(`
		PRAGMA journal_mode=WAL;
		PRAGMA synchronous=NORMAL;
		PRAGMA busy_timeout=5000;
		PRAGMA foreign_keys=ON;
	`)

	if err != nil {
		log.Fatalf("❌ Failed to set PRAGMAs: %v", err)
	}

	log.Printf("✅ Pure-Go SQLite initialized at %s", filepath)
}
