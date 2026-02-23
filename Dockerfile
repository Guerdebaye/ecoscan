FROM nginx:alpine

# Copy la page d'accueil
COPY index.html /usr/share/nginx/html/

# Configuration Nginx
COPY nginx.conf /etc/nginx/nginx.conf

# Expose le port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
