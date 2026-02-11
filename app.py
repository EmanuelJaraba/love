from flask import Flask, render_template
from datetime import date

app = Flask(__name__)

FECHA_INICIO = date(2026, 1, 30)  # 👈 CAMBIA ESTO
hoy = date.today()
dias_juntos = (hoy - FECHA_INICIO).days

frases = [
    "Eres mi lugar seguro ❤️",
    "Te elijo todos los días",
    "La distancia no cambia lo que siento",
    "Mi parte favorita del día es hablar contigo",
    "Eres mi persona favorita",
    "Cuando me levanto en la mañana y reviso mi celular, eres la primera persona que busco el mensaje",
    "Amo tu risa y la facilidad que tienes de hacerme sacar una sonrisa a mi, aunque este tendiendo un dia pesado.",
    "tus ojos son la cosa mas hermosa y la forma mas preciosa en la que Dios me ha mostrado cuan hermosa y perfecta es su belleza"
]

@app.route("/")
def pregunta():
    return render_template("index.html")

@app.route("/love")
def love():
    return render_template(
        "love.html",
        dias=dias_juntos,
        frases=frases
    )

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

