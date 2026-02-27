import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ProposalScreen = ({ onYes }) => {
    const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })
    const containerRef = useRef(null)
    const noButtonRef = useRef(null)

    const handleNoHover = () => {
        if (!containerRef.current || !noButtonRef.current) return

        const containerRec = containerRef.current.getBoundingClientRect()
        const buttonRec = noButtonRef.current.getBoundingClientRect()

        // Padding to keep button inside
        const padding = 20

        // Calculate max available range within the container
        const buffer = 40
        const maxX = (containerRec.width / 2) - buffer
        const maxY = (containerRec.height / 2) - buffer

        // Random position within container limits
        const randomX = (Math.random() - 0.5) * (containerRec.width - buttonRec.width - padding)
        const randomY = (Math.random() - 0.5) * (containerRec.height - buttonRec.height - padding)

        setNoPosition({ x: randomX, y: randomY })
    }

    return (
        <div
            className="relative flex flex-col items-center justify-center min-h-screen w-full p-4 overflow-hidden"
        >
            <div ref={containerRef} className="z-10 flex flex-col items-center max-w-4xl w-full">

                {/* Photo Frame Section with Glow */}
                <div className="relative mb-12 group">
                    <motion.div
                        className="absolute inset-0 bg-rose-300/30 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.6, 0.3]
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        animate={{ opacity: 1, scale: 1, rotate: -2 }}
                        transition={{ duration: 1, type: "spring" }}
                        className="photo-frame relative z-10"
                    >
                        <img
                            src="/images/proposal.png"
                            alt="Us"
                            className="w-48 h-64 md:w-64 md:h-80 object-cover rounded-sm border-b-8 border-white"
                        />
                        <div className="absolute top-2 right-2 flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-rose-400 opacity-50"></div>
                            <div className="w-2 h-2 rounded-full bg-rose-300 opacity-50"></div>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="glass-card p-8 md:p-12 rounded-3xl text-center"
                >
                    <h1 className="text-4xl md:text-7xl font-romantic text-purple-950 mb-6 drop-shadow-sm">
                        {import.meta.env.VITE_PROPOSAL_TITLE || "Will You Marry Me? 💍"}
                    </h1>

                    <p className="text-lg md:text-2xl text-purple-900/80 mb-10 font-medium italic">
                        "{import.meta.env.VITE_PROPOSAL_MESSAGE || "Every step I take, I want it to be by your side..."}"
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 min-h-[150px]">
                        <motion.button
                            whileHover={{ scale: 1.15, rotate: 2 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={onYes}
                            className="px-12 py-5 bg-linear-to-r from-rose-500 to-pink-500 text-white text-2xl font-bold rounded-full shadow-[0_10px_20px_-5px_rgba(244,63,94,0.4)] hover:shadow-[0_15px_25px_-5px_rgba(244,63,94,0.5)] transition-all cursor-pointer z-20"
                        >
                            Yes ❤️
                        </motion.button>

                        <motion.button
                            ref={noButtonRef}
                            animate={{ x: noPosition.x, y: noPosition.y }}
                            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                            onMouseEnter={handleNoHover}
                            onClick={handleNoHover} // For mobile touch
                            className="px-8 py-3 bg-white/40 backdrop-blur-md text-purple-950 text-xl font-semibold rounded-full border border-white/50 shadow-sm cursor-default select-none touch-none"
                        >
                            No 😅
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Dynamic Sparkles & Hearts Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden bg-linear-to-b from-pink-50/50 to-purple-50/50">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={`sparkle-${i}`}
                        className="sparkle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            transform: `scale(${Math.random()})`
                        }}
                    />
                ))}

                {[...Array(12)].map((_, i) => (
                    <motion.div
                        key={`heart-${i}`}
                        initial={{
                            opacity: 0,
                            scale: 0,
                            x: Math.random() * 100 + "%",
                            y: "110vh"
                        }}
                        animate={{
                            opacity: [0, 0.4, 0],
                            scale: [0.5, 1.2, 0.8],
                            y: "-10vh",
                            rotate: [0, 45, -45, 0]
                        }}
                        transition={{
                            duration: 8 + Math.random() * 7,
                            repeat: Infinity,
                            delay: Math.random() * 10,
                            ease: "easeInOut"
                        }}
                        className="absolute text-rose-300 -z-1"
                        style={{ fontSize: `${Math.random() * 2 + 1}rem` }}
                    >
                        ♥
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default ProposalScreen
