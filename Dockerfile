FROM nginx:1.27-alpine

LABEL org.opencontainers.image.title="Go3Monkeys - Learn Chinese with Ms. Lin"
LABEL org.opencontainers.image.description="Elementary Chinese learning app, quiz builder, gradebook, and offline teaching dashboard."
LABEL org.opencontainers.image.source="https://github.com/carston-star/Go3Monkeys"

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html styles.css i18n.js names.js xlsx-reader.js supabase-client.js curriculum-pack.js curriculum-library.js taiwan-map-data.js taiwan-geo-quiz.js store.js script.js manifest.json sw.js icon.svg /usr/share/nginx/html/

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/ || exit 1
