-- ============================================
-- SOCIETY MAINTENANCE TRACKER DATABASE SCHEMA
-- ============================================

-- USERS
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'resident'
        CHECK (role IN ('resident', 'admin')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- COMPLAINTS
CREATE TABLE IF NOT EXISTS complaints (
    id SERIAL PRIMARY KEY,

    resident_id INTEGER NOT NULL
        REFERENCES users(id)
        ON DELETE CASCADE,

    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,

    photo_url TEXT,

    status VARCHAR(20) NOT NULL DEFAULT 'OPEN'
        CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED')),

    priority VARCHAR(20) NOT NULL DEFAULT 'MEDIUM'
        CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH')),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP
);


-- COMPLAINT STATUS HISTORY
CREATE TABLE IF NOT EXISTS complaint_history (
    id SERIAL PRIMARY KEY,

    complaint_id INTEGER NOT NULL
        REFERENCES complaints(id)
        ON DELETE CASCADE,

    actor_id INTEGER NOT NULL
        REFERENCES users(id)
        ON DELETE CASCADE,

    old_status VARCHAR(20)
        CHECK (old_status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED')),

    new_status VARCHAR(20) NOT NULL
        CHECK (new_status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED')),

    note TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- NOTICE BOARD
CREATE TABLE IF NOT EXISTS notices (
    id SERIAL PRIMARY KEY,

    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,

    is_important BOOLEAN DEFAULT FALSE,

    created_by INTEGER NOT NULL
        REFERENCES users(id)
        ON DELETE CASCADE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);