import Sequelize from "sequelize";
import sequelize from "@/database/connection";
import recipeList from "@/database/models/RecipeList";
import recipe from "@/database/models/recipes";
import favouriteOffers from "@/database/models/FavouriteOffers"
import Category from "./products/categories";
import Item from "./products/items";
import mealPlans from "@/database/models/MealPlans";
import RecipePersonalNote from "./RecipePersonalNote";
import Contest from "./contest";
const db: any = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
sequelize
  .sync({ force: false }) // use `force: false` to avoid dropping the table if it exists
  .then(() => console.log("Database synchronized successfully"))
  .catch((err: any) => console.error("Error syncing database:", err));

db.recipeList = recipeList;
db.recipe = recipe;
db.favouriteOffers= favouriteOffers;
db.category = Category;
db.item = Item;
db.mealPlans = mealPlans;
db.personalNote = RecipePersonalNote;
db.contest = Contest;

Category.hasMany(Item, { foreignKey: "category_id", as: "items" });
Item.belongsTo(Category, { foreignKey: "category_id", as: "categories" });


export default db;
