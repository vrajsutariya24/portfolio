# Practical 11: Containerization with Docker
# Frontend Dockerfile - React + Vite
# Multi-stage build for optimized production image

# ============ STAGE 1: BUILDER ============
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build application
RUN npm run build

# ============ STAGE 2: PRODUCTION ============
FROM node:18-alpine

# Metadata
LABEL maintainer="Vraj Sutariya"
LABEL description="Practical 11: Student Portfolio - Containerized"
LABEL version="1.0"

# Set working directory
WORKDIR /app

# Install lightweight HTTP server
RUN npm install -g serve

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# Copy built application from builder
COPY --from=builder --chown=nodejs:nodejs /app/dist ./dist

# Switch to non-root user
USER nodejs

# Expose port (frontend runs on 3000 via serve)
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:3000/ || exit 1

# Start application
CMD ["serve", "-s", "dist", "-l", "3000"]
