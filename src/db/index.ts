
import { Pool } from 'pg'
import config  from '../config'


export const pool = new Pool({
    connectionString: config.connection_string
})

export const initDB = async () => {
    try {
            await pool.query(`CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY, 
                name VARCHAR(255) NOT NULL, 
                email VARCHAR(255) NOT NULL UNIQUE, 
                password VARCHAR(255) NOT NULL, 
                is_active BOOLEAN DEFAULT TRUE, 
                age INT,
                role VARCHAR(10) DEFAULT 'user',
                created_at TIMESTAMPTZ DEFAULT NOW(), 
                updated_at TIMESTAMPTZ DEFAULT NOW())`
                )
        
            await pool.query(`CREATE TABLE IF NOT EXISTS profiles (
                id SERIAL PRIMARY KEY,
                user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
                bio TEXT,
                address TEXT,
                phone VARCHAR(20),
                gender VARCHAR(10),
                created_at TIMESTAMPTZ DEFAULT NOW(),
                updated_at TIMESTAMPTZ DEFAULT NOW()
                )`)
        console.log('Database connected successfully and users table created')
    } catch (err) {
        console.error('Error initializing the database', err)
    }   
}