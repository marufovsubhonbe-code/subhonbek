from django.db import models

class Herosection(models.Model):
    title = models.CharField(max_length=100)
    subtitle = models.CharField(max_length=250)
   

class Portfolio(models.Model):
    title = models.CharField(max_length=150)
    image = models.ImageField(upload_to='rasmlar/', null=True, blank=True)

class Men_qilgan_ishlarim_va_jamoamim(models.Model):
    malumot = models.TextField(max_length=500)
    rasm = models.ImageField(upload_to='rasmlar/', null=True, blank=True)
    jamoa_rasm = models.ImageField(upload_to='rasmlar/', null=True, blank=True)
    rasm_3 = models.ImageField(upload_to='rasmlar/', null=True, blank=True)

class Men_haqimda(models.Model):
    rasm = models.ImageField(upload_to='rasmlar/', null=True, blank=True)


class Kasb_rasm(models.Model):
    rasm = models.ImageField(upload_to='rasmlar/', null=True, blank=True)


class again_logo(models.Model):
    rasm = models.ImageField(upload_to='rasmlar/',null=True,blank=True)

class Ulanish(models.Model):
    email = models.EmailField(max_length=100)
    phone = models.IntegerField()

class Menga_ulanish(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(max_length=100)
    messenge = models.TextField(max_length=500)

    
    