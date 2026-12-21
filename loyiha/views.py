from django.shortcuts import render
from . import models

def home(request):
    herro = models.Herosection.objects.last()
    portfolio = models.Portfolio.objects.all() 
    men_qilgan_ishlarim_va_jamoamim = models.Men_qilgan_ishlarim_va_jamoamim.objects.all()
    men_haqimda = models.Men_haqimda.objects.all()
    kasb = models.Kasb_rasm.objects.all()
    kasb_logo = models.again_logo.objects.all()
    ulanish = models.Ulanish.objects.last()

    context = {
        "herro" : herro,
        "portfolio" : portfolio,
        "qilganlarim" : men_qilgan_ishlarim_va_jamoamim,
        "men_haqimda" : men_haqimda,
        "kasb" : kasb,
        "kasb_logo" : kasb_logo,
        "ulanish" : ulanish
    }

    return render(request, 'index.html',context=context)