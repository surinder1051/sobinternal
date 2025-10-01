import { DataTypes, Model } from "sequelize";
import sequelize from "@/database/connection";
import RecipeList from "@/database/models/RecipeList";
import { defaultBannerCode } from "@/utils/constant";
class Recipe extends Model {}

Recipe.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    list_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: RecipeList,
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    recipe_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    is_deleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    banner: {
      type: DataTypes.ENUM({
        values: ["A", "B", "C", "D", "E", "F", "G", "H", "J"],
      }),
      defaultValue: defaultBannerCode,
    },
  },
  {
    sequelize,
    modelName: "Recipe",
    tableName: "recipes",
    timestamps: false,
  }
);
RecipeList.hasMany(Recipe, { foreignKey: "list_id", as: "recipes" });
Recipe.belongsTo(RecipeList, { foreignKey: "list_id", as: "list" });

export default Recipe;
