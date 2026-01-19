import { DataTypes } from "sequelize";
import sequelize from "../db/connect.js";


const Genre = sequelize.define('genre',{
    name: {
        type: DataTypes.STRING,
        allowNull: false
    }
},
{
    timestamps: false
});



export default Genre;