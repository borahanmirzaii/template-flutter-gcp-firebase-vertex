-- Flutty Database Indexes
-- Firebase Data Connect Migration
-- 
-- These indexes improve query performance for common operations
-- Run this migration after schema deployment

-- Foreign key indexes (improve join performance)
CREATE INDEX IF NOT EXISTS idx_project_user_id ON project(user_id);
CREATE INDEX IF NOT EXISTS idx_generated_file_project_id ON generated_file(project_id);

-- Status index (improve filtering by status)
CREATE INDEX IF NOT EXISTS idx_project_status ON project(status);

-- Created_at index (improve sorting by date)
CREATE INDEX IF NOT EXISTS idx_project_created_at ON project(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_generated_file_created_at ON generated_file(created_at DESC);

-- Vector similarity index (CRITICAL for RAG)
-- NOTE: Create this index AFTER you have data in the table
-- ivfflat index requires sufficient data (recommended: 1000+ rows)
-- Uncomment and run when ready:
-- CREATE INDEX idx_generated_file_embedding ON generated_file
--   USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- Composite indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_project_user_status ON project(user_id, status);
CREATE INDEX IF NOT EXISTS idx_project_user_created ON project(user_id, created_at DESC);

