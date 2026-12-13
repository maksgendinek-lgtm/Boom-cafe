export const menuData = [
  {
    category: 'Завтраки / Breakfast',
    items: [
      { name: 'Английский завтрак / English Breakfast', price: 450, desc: 'охотничьи колбаски, глазунья, шампиньоны, свежие овощи, хрустящие тосты / Hunter sausages, fried eggs, mushrooms, fresh vegetables, crispy toast' },
      { name: 'Сырники / Syrniki', price: 350, desc: 'со сгущёнкой или джемом / served with condensed milk or jam' },
      { name: 'Яичница-глазунья / Fried Eggs or Scrambled Eggs', price: 150, desc: 'из 3 яиц / choose classic fried eggs or fluffy scrambled eggs (3 eggs)' },
      { name: 'Каша / Porridge', price: 250, desc: 'овсяная/рисовая/манная / oatmeal, rice, semolina' },
      { name: 'Блины / Pancakes', price: 200, desc: 'со сгущёнкой, джемом или сметаной / served with condensed milk, jam or sour cream' },
      { name: 'Омлет с сыром / Omelette with Cheese', price: 220 },
      { name: 'Вареники / Dumplings', price: 380 },
    ],
  },
  {
    category: 'Салаты / Salads',
    items: [
      { name: 'Цезарь с курицей / Chicken Caesar Salad', price: 420 },
      { name: 'Хрустящие баклажаны / Crispy Eggplant', price: 360, desc: 'со свежими овощами и сладко-пикантным соусом / with fresh vegetables and a sweet and savory sauce' },
      { name: 'Греческий / Greek Salad', price: 340 },
      { name: 'Свежий салат / Fresh Salad', price: 300 },
      { name: 'Острый салат с говядиной / Spicy Beef Salad', price: 390 },
      { name: 'Жареная фунчоза с мясом / Fried Funchoza with Beef', price: 400 },
      { name: 'Овощная нарезка / Fresh Vegetable Platter', price: 380 },
      { name: 'Салат "Малибу" / Malibu Salad', price: 320 },
    ],
  },
  {
    category: 'Супы / Soups',
    items: [
      { name: 'Шорпо из говядины / Beef Soup', price: 360 },
      { name: 'Солянка / Solyanka', price: 380 },
      { name: 'Борщ / Borscht', price: 320 },
      { name: 'Мампар / Mampar', price: 320 },
      { name: 'Куриный суп с лапшой / Chicken Noodle Soup', price: 300 },
      { name: 'Рамен / Ramen', price: 350, desc: 'курица, яйцо, нори, зелёный лук / chicken, egg, nori, green onions' },
      { name: 'Пельмени / Pelmeni', price: 350 },
      { name: 'Жареные пельмени / Fried Pelmeni', price: 380 },
      { name: 'Суп по-казахски / Kazakh Soup', price: 380 },
    ],
  },
  {
    category: 'Восточная кухня / Eastern Dishes',
    items: [
      { name: 'Плов / Pilaf', price: 380 },
      { name: 'Куурдак из говядины / Beef Kuurdak', price: 580 },
      { name: 'Куурдак из курицы / Chicken Kuurdak', price: 450 },
      { name: 'Рагу с тефтелями / Meatball Stew', price: 450 },
      { name: 'Голубцы / Stuffed Cabbage Rolls', price: 450 },
      { name: 'Фаршированный перец / Stuffed Bell Pepper', price: 450 },
      { name: 'Манты / Manti', price: 420 },
      { name: 'Жареные манты / Fried Manti', price: 420 },
      { name: 'Дапанджи / Dapanji', price: 460, desc: 'фирменный острый азиатский соус / signature spicy Asian sauce' },
      { name: 'Вареники с картофелем / Potato Vareniki', price: 300 },
      { name: 'Бешбармак / Beshbarmak', price: 480 },
      { name: 'Босо лагман / Boso Lagman', price: 420, desc: 'жареный, с мясом и овощами / stir-fried noodles with beef and vegetables' },
      { name: 'Гуйру лагман / Guyru Lagman', price: 420 },
    ],
  },
  {
    category: 'Европейская кухня / European Dishes',
    items: [
      { name: 'Мушуро / Mushuro', price: 380, desc: 'говядина, шампиньоны, сладкий перец, омлет / beef, mushrooms, bell peppers, soft omelet' },
      { name: 'Ганфан / Ganfan', price: 380, desc: 'рис с говядиной / rice with beef, vegetables, signature sauce' },
      { name: 'Жаркое с курицей / Chicken Roast', price: 380 },
      { name: 'Картофель фри с мясом / French Fries with Beef', price: 450 },
      { name: 'Бифштекс с яйцом / Beefsteak with Egg', price: 410 },
      { name: 'Бефстроганов с грибами / Beef Stroganoff with Mushrooms', price: 450 },
      { name: 'Курица в кисло-сладком соусе / Sweet and Sour Chicken', price: 450 },
    ],
  },
  {
    category: 'Паста / Pasta',
    items: [
      { name: 'Фетучини с курицей / Chicken Fettuccine', price: 540 },
      { name: 'Аррабьята / Arrabbiata', price: 450, desc: 'пенне, острый томатный соус, черри / penne with spicy tomato sauce and cherry tomatoes' },
    ],
  },
  {
    category: 'Пицца / Pizza',
    items: [
      { name: 'Пепперони / Pepperoni Pizza', price: 540 },
      { name: 'Куриная / Chicken Pizza', price: 520 },
      { name: 'Азиатская / Asian Pizza', price: 560 },
      { name: 'Четыре сыра / Four Cheese Pizza', price: 560 },
    ],
  },
  {
    category: 'Гарниры / Side Dishes',
    items: [
      { name: 'Картофель фри / French Fries', price: 180 },
      { name: 'Деревенский картофель / Country-Style Potatoes', price: 180 },
      { name: 'Картофельное пюре / Mashed Potatoes', price: 150 },
      { name: 'Рис / Rice', price: 130 },
      { name: 'Макароны / Pasta', price: 130 },
      { name: 'Наггетсы / Chicken Nuggets', price: 180 },
    ],
  },
  {
    category: 'Кофе / Coffee',
    items: [
      { name: 'Капучино / Cappuccino 250мл', price: 240 },
      { name: 'Капучино / Cappuccino 350мл', price: 280 },
      { name: 'Латте / Latte 250мл', price: 260 },
      { name: 'Латте / Latte 350мл', price: 300 },
      { name: 'Раф / Raf Coffee 350мл', price: 300 },
    ],
  },
  {
    category: 'Горячие напитки / Hot Drinks',
    items: [
      { name: 'Горячий шоколад / Hot Chocolate', price: 200 },
      { name: 'Эспрессо / Espresso', price: 150 },
      { name: 'Американо / Americano 250мл', price: 170 },
      { name: 'Американо / Americano 350мл', price: 200 },
    ],
  },
  {
    category: 'Фреши / Fresh Juices (0.2Л)',
    items: [
      { name: 'Апельсиновый / Orange 0.2л', price: 300 },
      { name: 'Яблочный / Apple 0.2л', price: 250 },
      { name: 'Морковный / Carrot 0.2л', price: 200 },
    ],
  },
  {
    category: 'Лимонады / Lemonades (0.4Л / 1Л)',
    items: [
      { name: 'Мохито / Mojito 0.4л', price: 250 },
      { name: 'Мохито / Mojito 1л', price: 450 },
      { name: 'Ягодная лагуна / Fruit Lagoon 0.4л', price: 250 },
      { name: 'Ягодная лагуна / Fruit Lagoon 1л', price: 400 },
      { name: 'Манго-маракуйя / Mango Passion Fruit 0.4л', price: 250 },
      { name: 'Манго-маракуйя / Mango Passion Fruit 1л', price: 400 },
    ],
  },
  {
    category: 'Молочные коктейли / Milkshakes (0.4Л)',
    items: [
      { name: 'Орео / Oreo 0.4л', price: 300 },
      { name: 'Сникерс / Snickers 0.4л', price: 300 },
      { name: 'Нутелла / Nutella 0.4л', price: 300 },
    ],
  },
  {
    category: 'Смузи / Smoothies (0.4Л)',
    items: [
      { name: 'Клубника-банан / Strawberry & Banana 0.4л', price: 350 },
      { name: 'Ягодный / Fruit Smoothie 0.4л', price: 350 },
      { name: 'Детокс / Detox Smoothie 0.4л', price: 350 },
    ],
  },
  {
    category: 'Авторские чаи / Signature Teas',
    items: [
      { name: 'Фруктовый чай / Fruit Tea', price: 350 },
      { name: 'Облепиха с апельсином / Sea Buckthorn & Orange', price: 350 },
      { name: 'Малина с имбирем / Raspberry & Ginger', price: 360 },
      { name: 'Ташкентский / Tashkent Tea', price: 350 },
    ],
  },
  {
    category: 'Напитки / Soft Drinks',
    items: [
      { name: 'Coca-Cola, Fanta, Sprite 1л / Coca-Cola, Fanta, Sprite 1L', price: 150 },
      { name: 'Компот / Compote 1л', price: 120 },
      { name: 'Вода без газа / Still Water', price: 80 },
      { name: 'Вода с газом / Sparkling Water', price: 80 },
      { name: 'Сок / Juice', price: 250 },
      { name: 'Зелёный чай / Green Tea', price: 60 },
      { name: 'Чёрный чай / Black Tea', price: 60 },
    ],
  },
]