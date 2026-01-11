import { Sequelize, DataType, DataTypes } from "sequelize";
import { createConnection } from "mysql2/promise";

export const sequelize = new Sequelize("db_student", "root", "12345678", {
    dialect: "mysql",
    host: "localhost",
    // database: "courses_db",
    logging: false
})

export const Student = sequelize.define("student", {
    id: {
        primaryKey: true,
        autoIncrement: true,
        type: DataTypes.INTEGER
    },
    fullname: {
        allowNull: false,
        type: DataTypes.STRING
    },
    email: {
        allowNull: true,
        type: DataTypes.STRING
    },
    phone: {
        allowNull: false,
        type: DataTypes.STRING
    }
})
await Student.sync()