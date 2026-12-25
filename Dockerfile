# Use the official Bun image
FROM oven/bun:1-alpine

WORKDIR /app

# Copy dependency manifests first for better layer caching
COPY package.json bun.lock ./

# Install dependencies cleanly
RUN bun install --frozen-lockfile

# Copy the rest of your application code
COPY . .

# Build the Vite frontend (creates the dist/ folder)
RUN bun run build

# Expose the port your server listens on (update if different in server.ts)
EXPOSE 3000

# Run the TypeScript server directly with Bun
CMD ["bun", "run", "server.ts"]
