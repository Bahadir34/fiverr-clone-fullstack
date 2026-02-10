# ============================================
# Frontend Dockerfile - React + Vite + Nginx
# ============================================
# Stage 1: Build (React + Vite)
# ============================================
FROM node:20-alpine AS builder
WORKDIR /app

# package.json ve package-lock.json ile dependency cache
COPY package.json package-lock.json* ./
RUN npm ci

COPY . .

# Build zamanında API URL (Vite için)
ARG VITE_API_URL=http://localhost:3000/api/v1
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# ============================================
# Stage 2: Production - Nginx ile static serve
# ============================================
FROM nginx:alpine AS runner

RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Nginx varsayılan olarak non-root "nginx" kullanıcısı ile çalışabilir; ek USER gerekmez.

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:5173/ || exit 1

EXPOSE 5173

CMD ["nginx", "-g", "daemon off;"]