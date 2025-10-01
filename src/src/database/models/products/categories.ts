import { DataTypes, Model } from "sequelize";
import sequelize from "@/database/connection";
import { defaultBannerCode } from "@/utils/constant";

// import sequelize from "@/lib/db";
/**
 * Category Model
 * @param sequelize Database Connection Object
 * @returns category Model
 */
class Category extends Model {}

Category.init(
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
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    meta: {
      type: DataTypes.TEXT,
    },
    is_deleted: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    is_active: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    sorting: {
      type: DataTypes.STRING,
      defaultValue: "byDepartment",
    },
    banner: {
      type: DataTypes.ENUM({
        values: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J']
      }),
      defaultValue: defaultBannerCode,
    }
  },
  {
    sequelize,
    modelName: "Category",
    tableName: "categories",
    indexes: [
      {
        name: 'user_id_index',
        fields: ['user_id'], 
        unique: false 
      }
    ]
  }
);

export default Category;