import { DataTypes, Model } from "sequelize";
import sequelize from "@/database/connection";

class Contest extends Model {}

Contest.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    contest_id: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    banner_name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    requestId: {
      type: DataTypes.STRING(255),
      allowNull: false,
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
    modelName: "Contest",
    tableName: "contest",
    timestamps: false,
  }
);

export default Contest;
