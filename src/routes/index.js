import { Router } from 'express'
import GenreRouter from './genre.route.js'
import ActorRouter from './actor.route.js'
import DirectorRouter from './director.route.js' 
import MovieRouter from './movie.route.js'

const router = Router()

router.get('/', (req, res) => {
  res.json({ message: 'Welcome to Movies API' })
})

router.use("/api", GenreRouter);
router.use("/api", ActorRouter);
router.use("/api", DirectorRouter);
router.use("/api", MovieRouter);  


export default router