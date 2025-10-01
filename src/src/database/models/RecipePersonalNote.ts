import { DataTypes, Model } from "sequelize";
import sequelize from "@/database/connection";
import { defaultBannerCode } from "@/utils/constant";

// import sequelize from "@/lib/db";
/**
 * Recipe Personal Note Model
 * @param sequelize Database Connection Object
 * @returns RecipePersonalNote Model
 */
class RecipePersonalNote extends Model {}

RecipePersonalNote.init(
  {
    // Model attributes are defined here
    id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    recipe_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    personal_note: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    banner: {
      type: DataTypes.ENUM({
        values: ["A", "B", "C", "D", "E", "F", "G", "H", "J"],
      }),
      defaultValue: defaultBannerCode,
    }
  },
  {
    sequelize,
    modelName: "RecipePersonalNote",
    tableName: "user_recipe_personal_note",
  }
);

export default RecipePersonalNote;
