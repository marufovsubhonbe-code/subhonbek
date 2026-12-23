import requests
token = "9125955734:AAFZQTSpsLLFOYqJw19uRbO8f7CabjYPGsY"
chat_id = 6876839528

def send_telegram_messege(text):
    url = f"https://api.telegram.org/bot{token}/sendMessage"

    data = {
        "chat_id" : chat_id,
        "text": text,
        "parse_mode":"HTML"
    }
    print(data)
    a =requests.post(url,data=data)
    print(a)