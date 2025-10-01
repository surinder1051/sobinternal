// import Sequelize from "sequelize";
// import sequelize from "@/lib/db";
// import Category from "./products/categories";
// import Item from "./products/items";

// const db: any = {};
// db.Sequelize = Sequelize;
// db.sequelize = sequelize;
// // eslint-disable-next-line prettier/prettier
// sequelize.sync({ force: false }) // use `force: false` to avoid dropping the table if it exists
//   .then(() => console.log("Database synchronized successfully"))
//   .catch((err: any) => console.error("Error syncing database:", err));
// db.category = Category;
// db.item = Item;

// Category.hasMany(Item, { foreignKey: "category_id", as: "items" });
// Item.belongsTo(Category, { foreignKey: "category_id", as: "categories" });

// export default db;
