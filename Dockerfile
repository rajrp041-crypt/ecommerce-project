FROM php:8.3-apache
RUN apt-get update && apt-get install -y libpq-dev libcurl4-openssl-dev \
    && docker-php-ext-install pdo_pgsql curl

COPY . /var/www/html/
RUN echo "DirectoryIndex ecomhome.html" >> /etc/apache2/apache2.conf
EXPOSE 80
