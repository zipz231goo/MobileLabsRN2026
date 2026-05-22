# Лабораторна робота №2

## Тема
Навігація та списки в React Native.

---

## Мета роботи

Ознайомитися з:

* Drawer Navigation
* Stack Navigation
* FlatList
* SectionList
* передачею параметрів між екранами
* кастомізацією навігації

---

## Використані технології

* React Native
* Expo
* React Navigation
* Drawer Navigator
* Stack Navigator
* FlatList
* SectionList

---

## Структура проєкту

```text
lab2/
│
├── components/
│   └── CustomDrawer.js
│
├── data/
│   ├── news.js
│   └── sections.js
│
├── screens/
│   ├── MainScreen.js
│   ├── DetailsScreen.js
│   ├── ContactsScreen.js
│   └── SectionsScreen.js
│
├── App.js
└── package.json
```

---

## Реалізований функціонал

### Навігація

Реалізовано:

* Drawer Navigator
* Stack Navigator
* вкладену навігацію
* передачу параметрів між екранами

---

### FlatList

Реалізовано:

* список новин
* renderItem
* keyExtractor
* ListHeaderComponent
* ListFooterComponent
* ItemSeparatorComponent

---

### Advanced FlatList

Реалізовано:

* Pull To Refresh
* Infinite Scroll
* ActivityIndicator

---

### SectionList

Реалізовано:

* групування елементів
* секції
* заголовки секцій

---

### Custom Drawer

Реалізовано:

* кастомне меню
* стилізацію Drawer
* іконки
* кастомний header

---

## Встановлення та запуск

### Встановлення залежностей

```bash
npm install
```

---

### Запуск проєкту

```bash
npx expo start --tunnel
```

---

## Скріншоти

### Головний екран

<img src="./screenshots/screen_1.jpg" width="200" alt="Головний екран">

---

### Drawer Navigation

<img src="./screenshots/screen_2.jpg" width="200" alt="Навігація">

---

### Details Screen

<img src="./screenshots/screen_3.jpg" width="200" alt="Детальна">

---

### SectionList

<img src="./screenshots/screen_4.jpg" width="200" alt="Секції">

---

---

## Контрольні запитання

### 1. Чим відрізняється FlatList від ScrollView?

`ScrollView` рендерить одразу всі елементи списку, тому підходить лише для невеликих наборів даних.

`FlatList` використовує віртуалізацію та рендерить тільки ті елементи, які знаходяться на екрані. Це значно покращує продуктивність при роботі з великими списками.

---

### 2. Що таке віртуалізація списків?

Віртуалізація — це механізм оптимізації, при якому рендеряться лише видимі елементи списку, а не весь список повністю.

Це дозволяє:

* зменшити використання пам’яті
* покращити швидкодію застосунку
* ефективно працювати з великими масивами даних

---

### 3. Як здійснюється передача параметрів між екранами?

Передача параметрів здійснюється через метод `navigation.navigate()`.

Приклад:

```javascript id="r49ytf"
navigation.navigate('Details', {
  title: 'Новина',
});
```

Отримання параметрів на іншому екрані:

```javascript id="h5mr96"
const { title } = route.params;
```

---

### 4. Що таке вкладена навігація?

Вкладена навігація — це структура, у якій один Navigator знаходиться всередині іншого.

У лабораторній роботі використовується:

* Drawer Navigator
* всередині нього Stack Navigator

Це дозволяє створювати складну структуру переходів між екранами.

---

### 5. У яких випадках застосовується SectionList?

`SectionList` використовується для відображення згрупованих даних.

Наприклад:

* новини за категоріями
* контакти за літерами
* товари за типами

SectionList дозволяє створювати секції із заголовками та окремими елементами всередині кожної секції.


## Висновок

У ході виконання лабораторної роботи було реалізовано мобільний застосунок на React Native з використанням різних типів навігації та списків. Було отримано практичні навички роботи з Drawer Navigator, Stack Navigator, FlatList, SectionList та кастомізацією інтерфейсу застосунку.

## Автор

Студент: *Гірук О.О.* 
Група: *ЗІПЗ-23-1*

---