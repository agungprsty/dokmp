# Build stage: static Astro site
FROM node:22-alpine AS builder
WORKDIR /app
RUN corepack enable

# Lockfile + workspace settings first so the dependency layer is cached
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
# Canonical/hreflang/sitemap URLs are built from this. Pass the real origin:
#   docker build --build-arg SITE_URL=https://example.com .
ARG SITE_URL=http://localhost:4321
ENV SITE_URL=$SITE_URL
ENV ASTRO_TELEMETRY_DISABLED=1
RUN pnpm build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
