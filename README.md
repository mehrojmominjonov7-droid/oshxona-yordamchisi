# Oshxona Yordamchisi

Build a complete, modern, mobile-first web application called "Nima Pishiray?" ("What Should I Cook?") in Uzbek language with a warm, appetizing food-tech design.



Target audience: Everyday home cooks, students, and busy families in Uzbekistan looking for quick local meals as well as thousands of global recipes with step-by-step guides and cooking videos.



Design & UI Direction:

- Warm, clean palette: soft cream/off-white background (#FAF7F2), crisp white cards (#FFFFFF), warm terracotta/orange primary accent (#E85D04), fresh herb green secondary accent (#2D6A4F), and dark charcoal text (#1F2937).

- Responsive mobile-first layout with clean navigation tabs ("Bosh sahifa", "Dunyo oshxonasi", "Sevimlilar", "Xarid ro'yxati").

- High-quality food photos, cooking time badges, cuisine/category tags, loading skeletons, and smooth interactive transitions.



Core Features to Include:



1. "Muzlatkichim" (My Fridge) Smart Ingredient Selector:

   - Interactive categorized ingredient chips in Uzbek:

     * Asosiy: Tuxum, Kartoshka, Piyoz, Sabzi, Guruch, Makaron, Un, Yog'

     * Go'sht va baliq: Tovuq go'shti, Mol go'shti, Qiyma, Tovuq qanoti, Kolbasa

     * Sabzavot va ko'katlar: Pomidor, Bodring, Karam, Bulg'or qalampiri, Ko'katlar, Sarimsoq

     * Sut mahsulotlari: Pishloq, Tvorog, Qatiq/Kefir, Saryog', Sut

   - Select/deselect ingredients with live counter and "Tozalash" (Clear) button.

   - Automatically map selected Uzbek ingredients to English API search terms (e.g., Tuxum -> egg, Kartoshka -> potato, Tovuq go'shti -> chicken, Mol go'shti -> beef, Guruch -> rice, Pomidor -> tomato, Pishloq -> cheese, Makaron -> pasta) to fetch matching global recipes in real time alongside local dishes.



2. Dual Recipe Engine (Uzbek Local + Global TheMealDB API):

   - Local Featured Recipes ("Milliy va Tezkor"): Pre-populate 10–12 popular Uzbek household recipes (Tuxum va kartoshkali qovurma, Tez tayyor bo'ladigan tovuqli makaron, Kartoshka pyuresi, Sabzavotli omlet, Qiyma va kartoshkali zapekanka, Tovuq sho'rva, Pishloqli lavash/sendvich, Karamli dimlama, Guruchli tez palov, Tvorogli quymoq) with full Uzbek ingredients and step-by-step instructions.

   - Global Recipe Database: Integrate the free public TheMealDB API (`https://www.themealdb.com/api/json/v1/1/`) so users can browse and search thousands of dishes worldwide by name (`search.php?s=`), ingredient (`filter.php?i=`), category (`filter.php?c=`), or world cuisine (`filter.php?a=` — Italian, Turkish, Asian, American, Mexican, etc.).

   - Top Search Bar: "Istalgan taom yoki masalliqni qidiring..." searching both local and global recipes.

   - Match indicators on cards: show "100% tayyorlash mumkin" or "1-2 ta mahsulot yetishmaydi" for local fridge matches, plus quick filter pills ("Hammasi", "15-20 daqiqada", "Oson", "Milliy", "Dunyo oshxonasi").

   - "Menga farqi yo'q" (Surprise Me) button that picks 3 random dishes (mixing local and API random meals) for indecisive users.



3. Recipe Detail View with Embedded Video Player & Step Timer:

   - Video Section at the top:

     * If the recipe has a YouTube link (`strYoutube` from TheMealDB), embed a responsive playable YouTube iframe directly inside the modal/page so users can watch the cooking video immediately.

     * For local recipes or dishes without an embedded URL, provide a prominent "YouTube'da videosini ko'rish" button linking to a targeted YouTube search (`https://www.youtube.com/results?search_query=...`).

   - Full ingredient checklist highlighting what the user already selected in their fridge vs. missing items, with a one-click "Yetishmayotganlarini xarid ro'yxatiga qo'shish" button.

   - Numbered step-by-step cooking instructions with large, easy-to-read text and built-in interactive countdown timer buttons on timed steps (e.g., "10 daqiqa taymerni yoqish").



4. "Xarid Ro'yxati" (Shopping List) & Favorites:

   - Dedicated tab/drawer where users can view missing ingredients, add custom items in Uzbek, check off purchased items, clear completed items, and copy the formatted list with one click to share on Telegram/WhatsApp.

   - Persist selected fridge ingredients, favorite/saved recipes, and shopping list items in `localStorage`.



Ensure all UI labels, navigation, buttons, alerts, and local recipes are written in clear, natural Uzbek.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/22c230d0-94d8-4ef6-a610-6771e405ef34).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
