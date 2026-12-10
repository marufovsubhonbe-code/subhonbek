from django.db import models

class Herosection(models.Model):
    title = models.CharField(max_length=100)
    subtatle = models.CharField(max_length=250)

class Portfolio(models.Model):
    title = models.CharField(max_length=150)
    image = models.ImageField(upload_to='rasmlar')
