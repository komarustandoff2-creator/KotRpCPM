// БАЗА ТОВАРОВ KOTRP - ВАЛЮТА, АВТО, ДОМА

const products = {
    currency: [
        {
            id: 'cur1',
            title: 'Начальный пакет',
            description: '1.000.000 игровой валюты',
            price: '10₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-coins'
        },
        {
            id: 'cur2',
            title: 'Стандартный пакет',
            description: '3.000.000 игровой валюты',
            price: '25₽',
            oldPrice: '30₽',
            hot: false,
            icon: 'fas fa-coins'
        },
        {
            id: 'cur3',
            title: 'Премиум пакет',
            description: '10.000.000 игровой валюты',
            price: '95₽',
            oldPrice: '100₽',
            hot: true,
            icon: 'fas fa-gem'
        },
        {
            id: 'cur4',
            title: 'Максимальный пакет',
            description: '100.000.000 игровой валюты',
            price: '199₽',
            oldPrice: '250₽',
            hot: false,
            icon: 'fas fa-crown'
        },
        {
            id: 'cur5',
            title: 'Миллиардер',
            description: '1.000.000.000 игровой валюты',
            price: '999₽',
            oldPrice: '1200₽',
            hot: true,
            icon: 'fas fa-crown'
        }
    ],
    
    cars: [
        {
            id: 'car1',
            title: 'Rolls-Royce Cullinan',
            description: 'Роскошный внедорожник',
            price: '899₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-car'
        },
        {
            id: 'car2',
            title: 'BMW M4 Competition',
            description: 'Спортивный седан 2023 года',
            price: '199₽',
            oldPrice: '250₽',
            hot: false,
            icon: 'fas fa-car'
        },
        {
            id: 'car3',
            title: 'BMW M5 F90 Competition',
            description: 'Легендарный спортивный седан',
            price: '299₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-car'
        },
        {
            id: 'car4',
            title: 'Mercedes-Benz G-Knacc 6x6',
            description: 'Экстремальный внедорожник',
            price: '999₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-truck'
        },
        {
            id: 'car5',
            title: 'Lamborghini Huracan',
            description: 'Итальянский суперкар',
            price: '699₽',
            oldPrice: null,
            hot: false,
            icon: 'fas fa-car'
        },
        {
            id: 'car6',
            title: 'Rolls-Royce Dawn',
            description: 'Роскошный кабриолет (СКИДКА!)',
            price: '399₽',
            oldPrice: '899₽',
            hot: true,
            icon: 'fas fa-crown'
        },
        {
            id: 'car7',
            title: 'Koenigsegg Jesko',
            description: 'Шведский гиперкар',
            price: '1499₽',
            oldPrice: '1999₽',
            hot: true,
            icon: 'fas fa-rocket'
        },
        {
            id: 'car8',
            title: 'Mercedes-AMG Project One',
            description: 'Гиперкар Формулы 1',
            price: '799₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-car'
        },
        {
            id: 'car9',
            title: 'McLaren 720S',
            description: 'Британский суперкар',
            price: '399₽',
            oldPrice: null,
            hot: false,
            icon: 'fas fa-car'
        },
        {
            id: 'car10',
            title: 'Pagani Zonda Cinque Roadster',
            description: 'Эксклюзивный гиперкар',
            price: '1199₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-car'
        },
        {
            id: 'car11',
            title: 'Mercedes-AMG G65',
            description: 'Роскошный внедорожник',
            price: '159₽',
            oldPrice: '200₽',
            hot: false,
            icon: 'fas fa-car'
        },
        {
            id: 'car12',
            title: 'Lamborghini Urus',
            description: 'Спортивный внедорожник',
            price: '499₽',
            oldPrice: null,
            hot: false,
            icon: 'fas fa-car'
        },
        {
            id: 'car13',
            title: 'Lamborghini Veneno',
            description: 'Эксклюзивный суперкар',
            price: '1199₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-car'
        },
        {
            id: 'car14',
            title: 'Lamborghini Aventador',
            description: 'Итальянский суперкар',
            price: '699₽',
            oldPrice: null,
            hot: false,
            icon: 'fas fa-car'
        },
        {
            id: 'car15',
            title: 'Lamborghini Aventador LP',
            description: 'Улучшенная версия Aventador',
            price: '799₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-car'
        },
        {
            id: 'car16',
            title: 'Mercedes-Benz E-класс',
            description: 'Бизнес-седан',
            price: '199₽',
            oldPrice: null,
            hot: false,
            icon: 'fas fa-car'
        },
        {
            id: 'car17',
            title: 'Mercedes-Benz SLR',
            description: 'Легендарный спорткар',
            price: '999₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-car'
        },
        {
            id: 'car18',
            title: 'Bugatti Chiron',
            description: 'Французский гиперкар',
            price: '899₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-car'
        },
        {
            id: 'car19',
            title: 'Porsche 911 GT3',
            description: 'Немецкий спортивный автомобиль',
            price: '399₽',
            oldPrice: '450₽',
            hot: true,
            icon: 'fas fa-car'
        },
        {
            id: 'car20',
            title: 'Ferrari F40',
            description: 'Классический итальянский спорткар',
            price: '899₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-car'
        },
        {
            id: 'car21',
            title: 'McLaren Senna',
            description: 'Трековый гиперкар',
            price: '699₽',
            oldPrice: null,
            hot: false,
            icon: 'fas fa-car'
        },
        {
            id: 'car22',
            title: 'Mercedes-Benz CLK GTR AMG',
            description: 'Редкий суперкар 90-х',
            price: '1299₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-car'
        },
        {
            id: 'car23',
            title: 'Mercedes-AMG G65',
            description: 'Роскошный внедорожник (дубль, уже есть)',
            price: '159₽',
            oldPrice: '200₽',
            hot: false,
            icon: 'fas fa-car'
        }
    ],
    
    houses: [
        {
            id: 'house1',
            title: 'Стартовая квартира',
            description: 'Уютная квартира в центре города',
            price: '99₽',
            oldPrice: null,
            hot: true,
            icon: 'fas fa-home'
        },
        {
            id: 'house2',
            title: 'Загородный дом',
            description: 'Просторный дом с гаражом',
            price: '299₽',
            oldPrice: '350₽',
            hot: false,
            icon: 'fas fa-home'
        },
        {
            id: 'house3',
            title: 'Пентхаус',
            description: 'Роскошные апартаменты',
            price: '599₽',
            oldPrice: '700₽',
            hot: true,
            icon: 'fas fa-building'
        }
    ]
};

// НАСТРОЙКИ ПРОЕКТА
const config = {
    cardNumber: '2200 7005 2523 9263',
    cardBank: 'Тинькофф',
    telegramContact: '@EgorikGames791',
    telegramChat: '@KotRp1',
    botLink: 'https://t.me/KotRP_Bot'
};