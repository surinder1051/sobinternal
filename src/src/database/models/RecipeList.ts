import { DataTypes, Model } from "sequelize";
import sequelize from "@/database/connection";
import { defaultBannerCode } from "@/utils/constant";

class RecipeList extends Model {}

RecipeList.init(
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
    list_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    is_deleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    is_default: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    is_pinned: {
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
    modelName: "RecipeList",
    tableName: "recipe_list",
    timestamps: false,
  }
);

export default RecipeList;
