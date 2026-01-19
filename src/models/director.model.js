import { DataTypes } from "sequelize";
import sequelize from "../db/connect.js";

const Director = sequelize.define('director',{
    first_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    last_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    nationality: {
        type: DataTypes.STRING,
        allowNull: false
    },
    image : {
        type: DataTypes.STRING,
        allowNull: true
    },
    birthday: {
        type: DataTypes.DATE,
        allowNull: false
    },
},
{
    timestamps: false
});

export default Director;