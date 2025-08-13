#!/bin/bash
chmod -R 777 /var/*
chown -R www-data:www-data /var/*
/usr/sbin/apache2ctl -D FOREGROUND
cd /var/www/app

