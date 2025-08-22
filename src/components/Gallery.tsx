import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Heart, Star } from 'lucide-react';

const Gallery = () => {
  const creations = [
    {
      id: 1,
      title: 'Mariage Romantique',
      category: 'Mariage',
      image: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg',
      likes: 247,
      rating: 5
    },
    {
      id: 2,
      title: 'Setup Gaming Pro',
      category: 'Gaming',
      image: 'https://images.pexels.com/photos/7862463/pexels-photo-7862463.jpeg',
      likes: 189,
      rating: 5
    },
    {
      id: 3,
      title: 'Salon Moderne',
      category: 'Intérieur',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      likes: 156,
      rating: 4
    },
    {
      id: 4,
      title: 'Vitrine Restaurant',
      category: 'Commercial',
      image: 'https://images.pexels.com/photos/1172849/pexels-photo-1172849.jpeg',
      likes: 203,
      rating: 5
    },
    {
      id: 5,
      title: 'Chambre Adolescent',
      category: 'Intérieur',
      image: 'https://images.pexels.com/photos/1571437/pexels-photo-1571437.jpeg',
      likes: 134,
      rating: 5
    },
    {
      id: 6,
      title: 'Événement Corporate',
      category: 'Événement',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg',
      likes: 278,
      rating: 5
    }
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      'Mariage': 'bg-pink-500',
      'Gaming': 'bg-purple-500',
      'Intérieur': 'bg-cyan-500',
      'Commercial': 'bg-indigo-500',
      'Événement': 'bg-orange-500'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500';
  };

  return (
    <section id="nos-créations" className="py-20 bg-gradient-to-br from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-6">
            Nos Créations Récentes
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez quelques-unes de nos réalisations les plus populaires
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {creations.map((creation, index) => (
            <motion.div
              key={creation.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-pink-500/10 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={creation.image}
                  alt={creation.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  whileHover={{ scale: 1.1 }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60" />
                
                {/* Category Tag */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className={`absolute top-4 left-4 px-3 py-1 ${getCategoryColor(creation.category)} text-white text-sm font-semibold rounded-full`}
                >
                  {creation.category}
                </motion.div>

                {/* Quick View Button */}
                <motion.button
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition-all duration-300"
                >
                  <ExternalLink className="w-5 h-5" />
                </motion.button>

                {/* Neon Glow Effect on Hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="text-xl font-bold text-white mb-3 group-hover:text-pink-400 transition-colors duration-300"
                >
                  {creation.title}
                </motion.h3>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.4 }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-pink-400">
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">{creation.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(creation.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold text-sm transition-colors duration-300"
                  >
                    Voir détails
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-full text-lg hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300"
          >
            Voir toutes nos créations
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;