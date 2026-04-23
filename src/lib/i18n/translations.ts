export type Language = "uz" | "ru";

export type TranslationSchema = {
  common: {
    open: string;
    menu: string;
    cart: string;
    profile: string;
    favorites: string;
    orders: string;
    reservation: string;
    branches: string;
    all: string;
    viewAll: string;
    addToCart: string;
    confirmOrder: string;
    delivery: string;
    pickup: string;
    total: string;
    items: string;
    empty: string;
    back: string;
    search: string;
    categories: string;
    quickActions: string;
    recommended: string;
  };
  home: {
    premiumRestaurant: string;
    heroBadge: string;
    heroTitle: string;
    heroDescription: string;
    openMenu: string;
    reserveTable: string;
    rating: string;
    prepTime: string;
    available247: string;
    topDish: string;
    chefChoice: string;
    premium: string;
    sweetPick: string;
    todayOffer: string;
    offerDescription: string;
    viewOffer: string;
    branchLabel: string;
    quickMenu: string;
    quickMenuSub: string;
    quickReserve: string;
    quickReserveSub: string;
    quickOrder: string;
    quickOrderSub: string;
    quickProfile: string;
    quickProfileSub: string;
  };
  menuPage: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    itemCount: string;
  };
  cartPage: {
    title: string;
    subtitle: string;
    yourOrder: string;
    deliveryAddress: string;
    paymentDetails: string;
    products: string;
    deliveryFee: string;
    serviceFee: string;
    emptyCart: string;
    emptyCartDesc: string;
    backToMenu: string;
    quantityTotal: string;
  };
  profilePage: {
    title: string;
    subtitle: string;
    telegramUser: string;
    autoRegistered: string;
    active: string;
    myOrders: string;
    myOrdersSub: string;
    savedDishes: string;
    savedDishesSub: string;
    addresses: string;
    addressesSub: string;
    settings: string;
    settingsSub: string;
    recentActivity: string;
    statsOrders: string;
    statsRating: string;
    statsBonus: string;
  };
};

export const translations: Record<Language, TranslationSchema> = {
  uz: {
    common: {
      open: "Open",
      menu: "Menyu",
      cart: "Savatcha",
      profile: "Profil",
      favorites: "Sevimlilar",
      orders: "Buyurtmalar",
      reservation: "Bron",
      branches: "Filiallar",
      all: "Barchasi",
      viewAll: "Barchasi",
      addToCart: "Savatchaga qo‘shish",
      confirmOrder: "Buyurtmani tasdiqlash",
      delivery: "Delivery",
      pickup: "Pickup",
      total: "Jami",
      items: "mahsulot",
      empty: "Bo‘sh",
      back: "Orqaga",
      search: "Qidirish",
      categories: "Kategoriyalar",
      quickActions: "Quick actions",
      recommended: "Tavsiya etilgan taomlar",
    },
    home: {
      premiumRestaurant: "Premium restaurant",
      heroBadge: "Telegram Mini App experience",
      heroTitle: "Zamonaviy taomlar, premium xizmat",
      heroDescription:
        "Menyuni ko‘ring, stol bron qiling va buyurtmani bir necha bosishda yakunlang.",
      openMenu: "Menyuni ochish",
      reserveTable: "Stol bron",
      rating: "Reyting",
      prepTime: "Tayyorlash",
      available247: "Buyurtma",
      topDish: "Top dish",
      chefChoice: "Chef choice",
      premium: "Premium",
      sweetPick: "Sweet pick",
      todayOffer: "Bugungi maxsus taklif",
      offerDescription:
        "2 ta asosiy taom + 2 ichimlik uchun maxsus premium combo.",
      viewOffer: "Taklifni ko‘rish",
      branchLabel: "Chilonzor filiali",
      quickMenu: "Menu",
      quickMenuSub: "Taomlarni ko‘rish",
      quickReserve: "Bron",
      quickReserveSub: "Stol band qilish",
      quickOrder: "Buyurtma",
      quickOrderSub: "Savatchaga o‘tish",
      quickProfile: "Profil",
      quickProfileSub: "Shaxsiy kabinet",
    },
    menuPage: {
      title: "Menyu",
      subtitle: "Restaurant menu",
      searchPlaceholder: "Taom qidirish...",
      itemCount: "ta",
    },
    cartPage: {
      title: "Savatcha",
      subtitle: "Checkout",
      yourOrder: "Buyurtmangiz",
      deliveryAddress: "Yetkazib berish manzili",
      paymentDetails: "To‘lov tafsilotlari",
      products: "Mahsulotlar",
      deliveryFee: "Yetkazib berish",
      serviceFee: "Xizmat haqi",
      emptyCart: "Savatcha bo‘sh",
      emptyCartDesc: "Menyudan mahsulot qo‘shsang, bu yerda ko‘rinadi.",
      backToMenu: "Menyuga qaytish",
      quantityTotal: "Jami",
    },
    profilePage: {
      title: "Profil",
      subtitle: "Personal area",
      telegramUser: "Telegram foydalanuvchi",
      autoRegistered: "Avtomatik ro‘yxatdan o‘tgan profil",
      active: "Active",
      myOrders: "Mening buyurtmalarim",
      myOrdersSub: "Oldingi va aktiv orderlar",
      savedDishes: "Sevimlilar",
      savedDishesSub: "Saqlangan taomlar",
      addresses: "Manzillar",
      addressesSub: "Yetkazib berish adreslari",
      settings: "Sozlamalar",
      settingsSub: "Profil va ilova sozlamalari",
      recentActivity: "So‘nggi faollik",
      statsOrders: "Buyurtma",
      statsRating: "Rating",
      statsBonus: "Bonus",
    },
  },
  ru: {
    common: {
      open: "Открыто",
      menu: "Меню",
      cart: "Корзина",
      profile: "Профиль",
      favorites: "Избранное",
      orders: "Заказы",
      reservation: "Бронь",
      branches: "Филиалы",
      all: "Все",
      viewAll: "Все",
      addToCart: "Добавить в корзину",
      confirmOrder: "Подтвердить заказ",
      delivery: "Доставка",
      pickup: "Самовывоз",
      total: "Итого",
      items: "товаров",
      empty: "Пусто",
      back: "Назад",
      search: "Поиск",
      categories: "Категории",
      quickActions: "Быстрые действия",
      recommended: "Рекомендуемые блюда",
    },
    home: {
      premiumRestaurant: "Premium restaurant",
      heroBadge: "Telegram Mini App experience",
      heroTitle: "Современные блюда, премиальный сервис",
      heroDescription:
        "Смотрите меню, бронируйте стол и оформляйте заказ в несколько нажатий.",
      openMenu: "Открыть меню",
      reserveTable: "Забронировать стол",
      rating: "Рейтинг",
      prepTime: "Готовится",
      available247: "Заказ",
      topDish: "Топ блюдо",
      chefChoice: "Выбор шефа",
      premium: "Премиум",
      sweetPick: "Десерт",
      todayOffer: "Специальное предложение дня",
      offerDescription:
        "2 основных блюда + 2 напитка по специальному премиальному комбо.",
      viewOffer: "Смотреть предложение",
      branchLabel: "Филиал Чиланзар",
      quickMenu: "Меню",
      quickMenuSub: "Смотреть блюда",
      quickReserve: "Бронь",
      quickReserveSub: "Забронировать стол",
      quickOrder: "Заказ",
      quickOrderSub: "Перейти в корзину",
      quickProfile: "Профиль",
      quickProfileSub: "Личный кабинет",
    },
    menuPage: {
      title: "Меню",
      subtitle: "Restaurant menu",
      searchPlaceholder: "Поиск блюд...",
      itemCount: "шт",
    },
    cartPage: {
      title: "Корзина",
      subtitle: "Checkout",
      yourOrder: "Ваш заказ",
      deliveryAddress: "Адрес доставки",
      paymentDetails: "Детали оплаты",
      products: "Товары",
      deliveryFee: "Доставка",
      serviceFee: "Сервисный сбор",
      emptyCart: "Корзина пуста",
      emptyCartDesc: "Добавьте блюда из меню, и они появятся здесь.",
      backToMenu: "Вернуться в меню",
      quantityTotal: "Всего",
    },
    profilePage: {
      title: "Профиль",
      subtitle: "Personal area",
      telegramUser: "Пользователь Telegram",
      autoRegistered: "Профиль зарегистрирован автоматически",
      active: "Активен",
      myOrders: "Мои заказы",
      myOrdersSub: "Прошлые и активные заказы",
      savedDishes: "Избранное",
      savedDishesSub: "Сохранённые блюда",
      addresses: "Адреса",
      addressesSub: "Адреса доставки",
      settings: "Настройки",
      settingsSub: "Профиль и настройки приложения",
      recentActivity: "Последняя активность",
      statsOrders: "Заказы",
      statsRating: "Рейтинг",
      statsBonus: "Бонусы",
    },
  },
};