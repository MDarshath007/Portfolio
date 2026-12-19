FROM nginx:alpine
WORKDIR /Portfolio
COPY . /usr/share/nginx/html
EXPOSE 80