import { DataTypes, Model } from "sequelize";
import sequelize from "@/database/connection";
import { defaultBannerCode } from "@/utils/constant";
class MealPlans extends Model {}

MealPlans.init(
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
    recipe_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    meal_type_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    schedule_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    banner: {
      type: DataTypes.ENUM({
        values: ["A", "B", "C", "D", "E", "F", "G", "H", "J"],
      }),
      defaultValue: defaultBannerCode,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: "MealPlans",
    tableName: "meal_plans",
    timestamps: false,
  }
);

export default MealPlans;
