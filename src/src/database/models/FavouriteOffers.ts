import { DataTypes, Model } from "sequelize";
import sequelize from "@/database/connection";

class FavouriteOffers extends Model {}

FavouriteOffers.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    uid: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    offer_id: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    banner: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    offer_type: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    offer_description: {
      type: DataTypes.TEXT,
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
  },
  {
    sequelize,
    modelName: "FavouriteOffers",
    tableName: "favourite_offers",
    timestamps: false,
  }
);

export default FavouriteOffers;
