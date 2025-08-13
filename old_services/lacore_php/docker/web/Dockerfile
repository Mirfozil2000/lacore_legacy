FROM php:7.3-apache-stretch

RUN apt-get update -yqq && \
    apt-get install -y apt-utils zip unzip && \
    apt-get install -y nano && \
    apt-get install -y libzip-dev libpq-dev && \
    apt-get install -y libpng-dev && \
    apt-get install -y libgd-dev && \
    a2enmod rewrite && \
    docker-php-ext-install pdo_pgsql && \
    docker-php-ext-install pgsql && \
    docker-php-ext-configure zip --with-libzip && \
    docker-php-ext-install zip && \
    docker-php-ext-configure gd --with-freetype-dir=/usr/include/ --with-jpeg-dir=/usr/include/ && \
    docker-php-ext-install gd &&\
    rm -rf /var/lib/apt/lists/*

RUN php -r "readfile('http://getcomposer.org/installer');" | php -- --install-dir=/usr/bin/ --filename=composer



COPY default.conf /etc/apache2/sites-enabled/000-default.conf
COPY ./script.sh /var/

WORKDIR /var/www/app

RUN chown -R www-data:www-data /var/www/*
RUN chmod -R 777 /var/www/*

RUN chown -R www-data:www-data /var/*
RUN chmod -R 777 /var/*


EXPOSE 80