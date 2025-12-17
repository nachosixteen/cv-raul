// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"
import cv from "../data/cv.json"
import Card from "./card"



function Experience() {
    return(
        <motion.section
            className="experience"
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: 0.15
                    }
                }
            }}
        >
            <h3>Experiencia</h3>

            {cv.experience.map((job, index) => (
                <motion.div
                    key={index}
                    variants={{
                         hidden: { opacity: 0, y: 20 },
                         visible: { opacity: 1, y: 0 }
                }}
        >
            
                <Card key={index} {...job} />
              </motion.div>
            ))}
       </motion.section>
    )
}

export default Experience