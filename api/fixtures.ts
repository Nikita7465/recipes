import mongoose from "mongoose";
import config from "./config";
import { randomUUID } from "crypto";
import User from "./models/User";
import Recipe from "./models/Recipe";

const run = async () => {
  await mongoose.connect(config.db);
  const db = mongoose.connection;

  try {
    await db.dropCollection("users");
    await db.dropCollection("recipes");
  } catch (e) {
    console.log("Collections were not present, skipping drop...");
  }

  const [user1, user2] = await User.create(
    {
      username: "john_doe",
      password: "Qwerty123",
      displayName: "John Doe",
      token: randomUUID(),
    },
    {
      username: "jane_smith",
      password: "Qwerty123",
      displayName: "Jane Smith",
      token: randomUUID(),
    }
  );

  await Recipe.create(
    {
      author: user1._id,
      title: "Борщ",
      recipe:
        "Сварить говядину, добавить картофель. Отдельно обжарить свёклу, лук и морковь, добавить капусту и специи, соединить всё и варить до готовности.",
      image: "fixtures/borscht.png",
    },
    {
      author: user1._id,
      title: "Цезарь с курицей",
      recipe:
        "Обжарить курицу, нарезать салат романо, добавить сухарики, пармезан и соус на основе майонеза, анчоусов и чеснока.",
      image: "fixtures/caesar_salad.png",
    },
    {
      author: user1._id,
      title: "Паста Карбонара",
      recipe:
        "Обжарить бекон, отварить спагетти. Смешать яйца с тёртым пармезаном, соединить всё с пастой на выключенной плите.",
      image: "fixtures/carbonara_pasta.png",
    },
    {
      author: user1._id,
      title: "Шоколадные панкейки",
      recipe:
        "Смешать муку, какао, сахар, яйцо и молоко. Жарить на среднем огне с двух сторон до появления пузырьков.",
      image: "fixtures/chocolate_pancakes.png",
    },
    {
      author: user1._id,
      title: "Сырники творожные",
      recipe:
        "Смешать творог, сахар, яйцо и муку. Сформировать шарики, обжарить на сковороде или запечь в духовке.",
      image: "fixtures/cottage_cheese_pancakes.png",
    },
    {
      author: user2._id,
      title: "Лагман",
      recipe:
        "Обжарить мясо с луком и морковью, добавить болгарский перец, томаты и специи. Подать с лапшой и зеленью.",
      image: "fixtures/lagman.png",
    },
    {
      author: user2._id,
      title: "Салат Оливье",
      recipe:
        "Отварить картофель, морковь и яйца. Порезать всё с колбасой, огурцами и зелёным горошком, смешать с майонезом.",
      image: "fixtures/olivier_salad.png",
    },
    {
      author: user2._id,
      title: "Плов",
      recipe:
        "Обжарить лук и морковь, добавить мясо и специи. Засыпать промытый рис, залить водой и готовить под крышкой до готовности.",
      image: "fixtures/pilaf.png",
    },
    {
      author: user2._id,
      title: "Песочный торт",
      recipe:
        "Замесить тесто из масла, сахара, яйца и муки. Выпечь коржи, промазать варёной сгущёнкой или кремом и дать настояться.",
      image: "fixtures/shortcake.png",
    },
    {
      author: user2._id,
      title: "Тирамису",
      recipe:
        "Взбить маскарпоне с яйцами и сахаром. Обмакнуть савоярди в кофе, уложить слоями с кремом и убрать в холодильник.",
      image: "fixtures/tiramisu.png",
    }
  );

  await db.close();
};

run().catch(console.error);
