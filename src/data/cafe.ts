export const categories = ['Кофе', 'Чай', 'Выпечка', 'Завтраки'] as const
export type Category = typeof categories[number]
export type MenuItem = { id: string; name: string; category: Category; description: string; price: number; tag: string; art: 'cappuccino' | 'latte' | 'espresso' | 'croissant' | 'tea' | 'breakfast' }

export const menu: MenuItem[] = [
  { id: 'cappuccino', name: 'Капучино', category: 'Кофе', description: 'Нежная молочная пена и насыщенный эспрессо', price: 240, tag: 'Бестселлер', art: 'cappuccino' },
  { id: 'latte', name: 'Латте', category: 'Кофе', description: 'Бархатное молоко и мягкий кофейный вкус', price: 270, tag: 'Мягкий вкус', art: 'latte' },
  { id: 'espresso', name: 'Эспрессо', category: 'Кофе', description: 'Короткий, яркий, с нотами карамели', price: 160, tag: 'Классика', art: 'espresso' },
  { id: 'croissant', name: 'Круассан', category: 'Выпечка', description: 'Слоёный, хрустящий, на сливочном масле', price: 190, tag: 'Из печи', art: 'croissant' },
  { id: 'tea', name: 'Облепиховый чай', category: 'Чай', description: 'Облепиха, мёд и апельсин', price: 260, tag: 'Согревающий', art: 'tea' },
  { id: 'breakfast', name: 'Тост с авокадо', category: 'Завтраки', description: 'Скрембл, авокадо и зерновой хлеб', price: 390, tag: 'До 14:00', art: 'breakfast' },
]

export const options = {
  size: [{ name: '250 мл', price: 0 }, { name: '350 мл', price: 60 }, { name: '450 мл', price: 100 }],
  milk: [{ name: 'Обычное', price: 0 }, { name: 'Овсяное', price: 50 }, { name: 'Кокосовое', price: 60 }],
  syrup: [{ name: 'Без сиропа', price: 0 }, { name: 'Ваниль', price: 35 }, { name: 'Карамель', price: 35 }],
  extras: [{ name: 'Доп. эспрессо', price: 70 }, { name: 'Корица', price: 15 }],
}
export const coffeeBasePrice = 240
export function calculateCoffeePrice(size: number, milk: number, syrup: number, extras: number[]) {
  return coffeeBasePrice + options.size[size].price + options.milk[milk].price + options.syrup[syrup].price
    + extras.reduce((sum, i) => sum + options.extras[i].price, 0)
}

export const events = [
  { title: 'Вечер живой музыки', type: 'Музыка', offset: 5, time: '18:30', art: 'music' },
  { title: 'Знакомство с кофе', type: 'Дегустация', offset: 12, time: '12:00', art: 'tasting' },
  { title: 'Долгий завтрак', type: 'Завтрак', offset: 19, time: '10:00', art: 'brunch' },
]
export const reviews = [
  { name: 'Анна К.', text: 'Очень уютное место! Капучино с нежной пенкой, а круассаны будто только из Парижа. Теперь заходим каждую субботу.', detail: 'Гость кофейни' },
  { name: 'Михаил С.', text: 'Люблю здесь начинать утро. Спокойная музыка, приветливые бариста и действительно вкусный кофе.', detail: 'Гость кофейни' },
  { name: 'Елена В.', text: 'Зашли на дегустацию и остались на завтрак. Понравилось, что о каждом зерне рассказывают с таким теплом.', detail: 'Гость кофейни' },
]
export const cafe = {
  address: 'Михайловск, ул. Ленина, 152',
  hours: 'Ежедневно, 08:00–22:00',
  phone: '+7 (8652) 00-00-00',
  map: 'https://yandex.ru/maps/?text=Михайловск%20Ставропольский%20край%20улица%20Ленина%20152',
  telegram: 'https://t.me/',
  vk: 'https://vk.com/',
}

