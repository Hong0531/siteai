FROM node:22

ENV TZ=Asia/Seoul
WORKDIR /app

COPY package*.json bun.lock* ./
RUN npm install -g bun
RUN bun install --ignore-scripts

COPY . .

# .env.prod를 .env로 복사
RUN cp .env.prod .env

RUN bun run quasar prepare
RUN bun run build

EXPOSE 6011
CMD ["bun", "start"]
