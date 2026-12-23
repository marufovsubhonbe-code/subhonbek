from django.shortcuts import render , redirect
from . import models
from . import bot

def home(request):
    herro = models.Herosection.objects.last()
    portfolio = models.Portfolio.objects.all() 
    men_qilgan_ishlarim_va_jamoamim = models.Men_qilgan_ishlarim_va_jamoamim.objects.last()
    men_haqimda = models.Men_haqimda.objects.all()
    kasb = models.Kasb_rasm.objects.all()
    kasb_logo = models.again_logo.objects.all()
    ulanish = models.Ulanish.objects.last()
    menga_ulanish = models.Menga_ulanish.objects.all()

    context = {
        "herro" : herro,
        "portfolio" : portfolio,
        "qilganlarim" : men_qilgan_ishlarim_va_jamoamim,
        "men_haqimda" : men_haqimda,
        "kasb" : kasb,
        "kasb_logo" : kasb_logo,
        "ulanish" : ulanish,
        "menga_ulanish" : menga_ulanish,
    }
    if request.method == "POST":
        name = request.POST.get("name")
        email = request.POST.get("email")
        message = request.POST.get("message")
        contect = models.Menga_ulanish.objects.create(
            name = name,
            email = email,
            messenge = message
        )
        matn = f"""
Sizga yangi xabar keldi!📨
Ism 👤: {name}
Email 🌐︎: {email}
Xabar 📨: {message}
        """ 

        bot.send_telegram_messege(text=matn)
        return redirect("home")
        

    return render(request, 'index.html',context=context)