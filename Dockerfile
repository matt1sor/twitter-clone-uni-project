FROM node:22.11.0-alpine as frontend-app

# frontend
WORKDIR /frontend

COPY frontend/src src
COPY frontend/public pubic
COPY frontend/hooks hooks
COPY frontend/store store
COPY frontend/.env.production frontend/index.html frontend/package*.json frontend/vite.*.js ./

RUN npm ci

RUN npm run build

FROM node:22.11.0-alpine as backend-app
# backend
WORKDIR /backend

COPY backend/db db
COPY backend/middlewear middlewear
COPY backend/routes routes
COPY backend/utils utils
COPY backend/.prettierrc backend/index.js backend/package*.json ./
COPY --from=frontend-app ../frontend/dist ./public

RUN npm ci

EXPOSE 3000

CMD ["node", "index.js"]
