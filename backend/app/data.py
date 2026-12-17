from app.schemas import Interview, Link, Profile, Project
from app.security import hash_password

IMAGES = "/static/images"

PROFILE = Profile(
    title='Привет, я - Миша "Мерион" или же "Миксон"',
    avatar=f"{IMAGES}/ya.png",
    about=[
        "Я занимаюсь мультипликацией, музыкой и разработкой игр. "
        "Также учусь и изучаю языки программирования: HTML/JavaScript/Python.",
        "3D-режиссёр, сценарист, разработчик игр, автор песен "
        "и инструментальных композиций в разных жанрах.",
    ],
    background=f"{IMAGES}/bg1.png",
    banner=f"{IMAGES}/nz1.png",
)

PROJECTS: list[Project] = [
    Project(
        slug="mixon",
        title="MIXON",
        description="Машинимы, мультфильмы, песни. Веду с 2017 года.",
        since_year=2017,
        image=f"{IMAGES}/pr1.png",
        background=f"{IMAGES}/bg2.png",
        banner=f"{IMAGES}/nz2.png",
        links=[
            Link(title="YouTube-канал", url="https://www.youtube.com/@MIXONN"),
            Link(title="Telegram-канал", url="https://t.me/MIXONSOVA"),
            Link(
                title="Тема на форуме World of Players",
                url="https://worldofplayers.ru/threads/43942/#post-1245522",
            ),
        ],
    ),
    Project(
        slug="aprock",
        title="Aprock",
        description=(
            "Что такое Апрок? Апрок - это нечто большее, чем творческий проект, "
            "это мир, созданный нашей командой еще в далеком 2021 году. "
            "Со своими монстрами, городами, поселениями, со своими Крочтами и Ичперами... "
            "Активно существует и развивается с 2021 года."
        ),
        since_year=2021,
        image=f"{IMAGES}/pr2.png",
        background=f"{IMAGES}/bg3.png",
        banner=f"{IMAGES}/nz3.png",
        links=[
            Link(title="Telegram-канал разработки", url="https://t.me/Aprock_dev"),
        ],
    ),
]

INTERVIEWS: list[Interview] = [
    Interview(
        id=1,
        title="Озвучка своих машиним",
        text=(
            "Как же машиниме без озвучки? Разумеется, видел я и немые машинимы, "
            "и это тоже иногда интересно и комично, но погружение в них хуже, "
            "на мой взгляд и некоторые люди слушают а не смотрят, для них то минус, "
            "определённо. Я придерживаюсь того же принципа, озвучивать свои машинимы "
            "сам, в одиночку. Лишь редко прибегая к помощи близких - родственников "
            "или друзей, если речь идёт о масштабных проектах. Для меня это своего "
            'рода "терапия?", интересно примерять разные роли, и выкручиваться перед '
            "микрофоном, делая действительно годный для машинимы голос, например "
            "голос лорда Хагина, или скелета из призрачной таверны или пискли "
            "в Хранителях Хаоса 2."
        ),
    ),
    Interview(
        id=2,
        title="Как я делаю свои машинимы?",
        text=(
            "Я придерживаюсь абсолютного принципа импровизировать всё на месте, "
            "в голове держа лишь общий сценарий и какую картинку я в итоге хотел бы "
            "получить, на месте импровизирую и черновое озвучание, перезаписываю его "
            "позднее в более высоком качестве, потому, все шуточки и фразочки "
            "из моих машиним - это чистая импровизация."
        ),
    ),
]

# Пользователи. Логин: merion, пароль: aprock2021 (поменяйте на свои).
USERS: dict[str, dict[str, str]] = {
    "merion": {
        "username": "merion",
        "display_name": "Миша Мерион",
        "password_hash": hash_password("aprock2021"),
    },
}