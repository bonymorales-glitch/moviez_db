import { DataTypes } from "sequelize";
import sequelize from "../db/connect.js";
import Genre from "./genre.model.js";
import Actor from "./actor.model.js";
import Director from "./director.model.js";


const Movie = sequelize.define('movie',{
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    image : {
        type: DataTypes.STRING,
        allowNull: true
    },
    synopsis: {
        type: DataTypes.STRING,
        allowNull: false
    },
    releaseYear : {
        type: DataTypes.DATE,
        allowNull: false
    }
},
{
    timestamps: false
});

Movie.belongsToMany(Genre, {through: 'Movie_Genres'});
Genre.belongsToMany(Movie, {through: 'Movie_Genres'});

Movie.belongsToMany(Actor, {through: 'Movie_Actors'});
Actor.belongsToMany(Movie, {through: 'Movie_Actors'});  

Movie.belongsToMany(Director, {through: 'Movie_Directors'});
Director.belongsToMany(Movie, {through: 'Movie_Directors'}); 

export default Movie;