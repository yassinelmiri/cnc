import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Zap, Settings } from 'lucide-react';

const Customization = () => {
  const [selectedColor, setSelectedColor] = useState('#ff0080');
  const [selectedSize, setSelectedSize] = useState('medium');
  const [neonText, setNeonText] = useState('VOTRE TEXTE');

  const colors = [
    { name: 'Rose', value: '#ff0080', gradient: 'from-pink-500 to-rose-600' },
    { name: 'Cyan', value: '#00ffff', gradient: 'from-cyan-500 to-teal-600' },
    { name: 'Violet', value: '#8b5cf6', gradient: 'from-purple-500 to-violet-600' },
    { name: 'Vert', value: '#00ff88', gradient: 'from-green-500 to-emerald-600' },
    { name: 'Orange', value: '#ff8800', gradient: 'from-orange-500 to-amber-600' },
    { name: 'Bleu', value: '#0088ff', gradient: 'from-blue-500 to-indigo-600' }
  ];

  const sizes = [
    { name: 'Petit', value: 'small', width: 'w-32', price: '300 DHS' },
    { name: 'Moyen', value: 'medium', width: 'w-48', price: '500 DHS' },
    { name: 'Grand', value: 'large', width: 'w-64', price: '699 DHS' }
  ];

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 20%, ${selectedColor} 0%, transparent 50%),
                             radial-gradient(circle at 80% 80%, ${selectedColor} 0%, transparent 50%)`,
            backgroundSize: '300% 300%',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-6">
            Personnalisation Interactive
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Visualisez votre néon en temps réel et créez le design parfait pour votre projet
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Neon Preview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center items-center min-h-[400px] bg-gray-900/30 backdrop-blur-sm rounded-3xl border border-gray-700/50 p-8"
          >
            <div className="text-center">
              <motion.h3
                key={`${neonText}-${selectedColor}-${selectedSize}`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className={`font-bold ${
                  selectedSize === 'small' ? 'text-4xl' :
                  selectedSize === 'medium' ? 'text-6xl' : 'text-8xl'
                } text-white relative`}
                style={{
                  textShadow: `
                    0 0 10px ${selectedColor},
                    0 0 20px ${selectedColor},
                    0 0 30px ${selectedColor},
                    0 0 40px ${selectedColor}
                  `,
                }}
              >
                {neonText}
                
                {/* Animated glow effect */}
                <motion.span
                  className="absolute inset-0"
                  style={{ color: selectedColor }}
                  animate={{
                    textShadow: [
                      `0 0 20px ${selectedColor}, 0 0 30px ${selectedColor}, 0 0 40px ${selectedColor}`,
                      `0 0 10px ${selectedColor}, 0 0 20px ${selectedColor}, 0 0 30px ${selectedColor}`,
                      `0 0 20px ${selectedColor}, 0 0 30px ${selectedColor}, 0 0 40px ${selectedColor}`,
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  {neonText}
                </motion.span>
              </motion.h3>
              
              <motion.div
                className="mt-8 text-gray-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Aperçu en temps réel de votre néon personnalisé
              </motion.div>
            </div>
          </motion.div>

          {/* Customization Controls */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Text Input */}
            <div>
              <label className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                <Zap className="w-5 h-5 text-pink-400" />
                Votre texte
              </label>
              <input
                type="text"
                value={neonText}
                onChange={(e) => setNeonText(e.target.value.toUpperCase())}
                className="w-full p-4 bg-gray-800/50 border border-gray-600 rounded-xl text-white text-lg focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all duration-300"
                placeholder="Entrez votre texte..."
                maxLength={20}
              />
            </div>

            {/* Color Selection */}
            <div>
              <label className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                <Palette className="w-5 h-5 text-purple-400" />
                Couleur
              </label>
              <div className="grid grid-cols-3 gap-3">
                {colors.map((color) => (
                  <motion.button
                    key={color.value}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedColor(color.value)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      selectedColor === color.value
                        ? 'border-white shadow-lg'
                        : 'border-gray-600 hover:border-gray-400'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${color.value}40, ${color.value}20)`
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-full mx-auto mb-2"
                      style={{ backgroundColor: color.value, boxShadow: `0 0 20px ${color.value}50` }}
                    />
                    <span className="text-sm text-white font-medium">{color.name}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <label className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                <Settings className="w-5 h-5 text-cyan-400" />
                Taille
              </label>
              <div className="grid grid-cols-3 gap-3">
                {sizes.map((size) => (
                  <motion.button
                    key={size.value}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedSize(size.value)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      selectedSize === size.value
                        ? 'border-cyan-400 bg-cyan-400/10'
                        : 'border-gray-600 bg-gray-800/30 hover:border-gray-400'
                    }`}
                  >
                    <span className="text-white font-medium">{size.name}</span>
                    <div className="text-xs text-cyan-400 mt-1">{size.price}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-xl text-lg hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>Demander un devis - À partir de {sizes.find(s => s.value === selectedSize)?.price}</span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Customization;