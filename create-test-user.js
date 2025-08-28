import Database from 'better-sqlite3';
import dotenv from 'dotenv';

dotenv.config();

const dbPath = process.env.DATABASE_URL.replace('file:', '');
const db = new Database(dbPath);

const email = "test@cuewise.com";
const password = "testpassword123"; // Plain text for now - will be hashed by server
const name = "Test User";

// Check if user already exists
const existingUser = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

if (existingUser) {
  console.log("Test user already exists!");
  console.log("Email:", email);
  console.log("Password:", password);
} else {
  // Create the user with a simple ID
  const userId = `user_${Date.now()}`;
  
  try {
    db.prepare(`
      INSERT INTO users (id, email, password, name, role, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(userId, email, password, name, "admin", Date.now(), Date.now());
    
    console.log("✅ Test user created successfully!");
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Note: Password will be hashed when you first log in through the API");
  } catch (error) {
    console.error("Error creating test user:", error);
  }
}

db.close();
