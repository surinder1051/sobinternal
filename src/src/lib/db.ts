import { Sequelize } from "sequelize";
//  Using Sequelize Database Connection
const sequelize = new Sequelize(
  process.env.DB_NAME!,
  process.env.DB_USER!,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: "mssql",
    dialectOptions: {
      options: { requestTimeout: 300000 },
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    logging: function (str: any) {
      // for logging
      // console.log('SQL str', str);
    },
  }
);
sequelize
  .authenticate()
  .then(() => {
    console.log("connection created");
  })
  .catch((err: any) => {
    console.log(err, "err");
  });

export default sequelize;
