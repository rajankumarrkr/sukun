import { useEffect } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'

const CelebrationScreen = () => {
    useEffect(() => {
        // Continuous confetti for 15 seconds
        const duration = 15 * 1000
        const animationEnd = Date.now() + duration
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

        const randomInRange = (min, max) => Math.random() * (max - min) + min

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now()

            if (timeLeft <= 0) {
                return clearInterval(interval)
            }

            const particleCount = 50 * (timeLeft / duration)

            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            })
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            })
        }, 250)

        // Initial big burst
        confetti({
            particleCount: 200,
            spread: 90,
            origin: { y: 0.6 }
        })

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen w-full p-4 overflow-hidden bg-linear-to-tr from-pink-100 via-rose-50 to-purple-100">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                }}
                className="glass-card p-10 md:p-16 rounded-[3rem] text-center max-w-3xl w-full z-10"
            >
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="mb-8"
                >
                    <div className="relative inline-block photo-frame">
                        <img
                            src="/images/celebration.png"
                            alt="Celebration"
                            className="w-40 h-40 md:w-56 md:h-56 object-cover rounded-full border-4 border-white shadow-xl"
                        />
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="absolute -bottom-2 -right-2 text-5xl"
                        >
                            💖
                        </motion.div>
                    </div>
                </motion.div>

                <h1 className="text-6xl md:text-9xl font-romantic text-purple-950 mb-8 drop-shadow-lg scale-110">
                    {import.meta.env.VITE_CELEBRATION_TITLE || "She Said YES!"}
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="text-2xl md:text-4xl text-rose-600 font-romantic mb-12"
                >
                    "{import.meta.env.VITE_CELEBRATION_MESSAGE || "To a lifetime of love and laughter..."}"
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="flex justify-center gap-6 text-5xl"
                >
                    <span>✨</span>
                    <motion.span animate={{ rotate: [0, 20, -20, 0] }} transition={{ repeat: Infinity, duration: 2 }}>💍</motion.span>
                    <span>✨</span>
                    <motion.span animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}>🥂</motion.span>
                    <span>✨</span>
                </motion.div>
            </motion.div>

            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none opacity-40">
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{
                            y: [0, -1000],
                            opacity: [0, 1, 0],
                            x: (Math.random() - 0.5) * 200
                        }}
                        transition={{
                            duration: 10 + Math.random() * 10,
                            repeat: Infinity,
                            delay: Math.random() * 5
                        }}
                        className="absolute bottom-0 text-rose-400"
                        style={{ left: `${Math.random() * 100}%`, fontSize: `${Math.random() * 20 + 20}px` }}
                    >
                        ♥
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default CelebrationScreen
