import { DataTypes, Model } from "sequelize";
import sequelize from "@/database/connection";
/**
 * Items Model
 * @param sequelize Database Connection Object
 * @returns items Model
 */

class Item extends Model {}

Item.init(
  {
    // Model attributes are defined here
    id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    category_id: {
      type: DataTypes.BIGINT,
    },
    item_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.TEXT,
    },
    quantity: {
      type: DataTypes.INTEGER,
    },
    meta: {
      type: DataTypes.TEXT,
    },
    is_favourite: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    is_shopped: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    is_deleted: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    modelName: "Item",
    tableName: "items",
  }
);

export default Item;
