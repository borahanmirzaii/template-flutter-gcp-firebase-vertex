# Dockerfile for Flutty Codegen Service
# Purpose: Container for Flutter code generation service on Cloud Run
# Effect: Provides Flutter SDK and code generation tools
# Decision: Use official Flutter Docker image with Python for AI integration

FROM cirrusci/flutter:stable

# Install Python 3.12 for AI/ML integration
RUN apt-get update && \
    apt-get install -y python3.12 python3-pip && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy service code
COPY . .

# Install Python dependencies (if requirements.txt exists)
RUN if [ -f requirements.txt ]; then pip3 install -r requirements.txt; fi

# Expose port (Cloud Run will set PORT env var)
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8080/health || exit 1

# Run the service
CMD ["python3", "main.py"]

