// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"

function Card({role, company, from}) {
    return (
        <motion.div 
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
        >
            <h4>{role}</h4>
            <p><strong>Empresa:</strong> {company}</p>
            <small>Desde: {from}</small>
        </motion.div>
    )
}

export default Card