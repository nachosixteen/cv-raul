//Importamos los datos desde cv.jason para que se visualice en el header
import cv from "../data/cv.json"
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"

function Header() {
    return(
        <motion.header
            className="header"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <h1>{cv.name}</h1>
            <h2>{cv.age}</h2>
            <h2>{cv.role}</h2>
            <p>{cv.profile}</p>
        </motion.header>
    )
}

export default Header