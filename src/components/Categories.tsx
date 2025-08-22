import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Gamepad2, Home, Building2 } from 'lucide-react';

const Categories = () => {
  const categories = [
    {
      icon: Heart,
      title: 'Mariages & Événements',
      description: 'Créez une ambiance magique pour vos moments précieux',
      image: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg',
      color: 'pink'
    },
    {
      icon: Gamepad2,
      title: 'Gaming & Setup',
      description: 'Illuminez votre espace gaming avec style',
      image: 'https://images.pexels.com/photos/7862463/pexels-photo-7862463.jpeg',
      color: 'purple'
    },
    {
      icon: Home,
      title: 'Déco Intérieure',
      description: 'Transformez votre intérieur en espace lumineux unique',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      color: 'cyan'
    },
    {
      icon: Building2,
      title: 'Entreprises & Vitrines',
      description: 'Attirez l\'attention avec un éclairage professionnel',
      image: 'https://images.pexels.com/photos/1172849/pexels-photo-1172849.jpeg',
      color: 'indigo'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      pink: {
        gradient: 'from-pink-500 to-rose-600',
        border: 'border-pink-500/50',
        glow: 'shadow-pink-500/25',
        text: 'text-pink-400'
      },
      purple: {
        gradient: 'from-purple-500 to-violet-600',
        border: 'border-purple-500/50',
        glow: 'shadow-purple-500/25',
        text: 'text-purple-400'
      },
      cyan: {
        gradient: 'from-cyan-500 to-teal-600',
        border: 'border-cyan-500/50',
        glow: 'shadow-cyan-500/25',
        text: 'text-cyan-400'
      },
      indigo: {
        gradient: 'from-indigo-500 to-blue-600',
        border: 'border-indigo-500/50',
        glow: 'shadow-indigo-500/25',
        text: 'text-indigo-400'
      }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="catégories" className="py-20 bg-gradient-to-br from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-6">
            Nos Catégories
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez nos différents domaines d'expertise pour illuminer tous vos projets
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => {
            const colorClasses = getColorClasses(category.color);
            const Icon = category.icon;
            
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`group relative bg-gray-800/50 backdrop-blur-sm border ${colorClasses.border} rounded-2xl overflow-hidden hover:shadow-2xl hover:${colorClasses.glow} transition-all duration-500`}
              >
                {/* Background Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent`} />
                  
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                    className={`absolute top-4 right-4 p-3 bg-gradient-to-r ${colorClasses.gradient} rounded-full`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className={`text-xl font-bold ${colorClasses.text} mb-3`}>
                    {category.title}
                  </h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {category.description}
                  </p>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-2 px-4 bg-gradient-to-r ${colorClasses.gradient} text-white font-semibold rounded-lg hover:shadow-lg transition-shadow duration-300`}
                  >
                    Explorer
                  </motion.button>
                </div>

                {/* Glow Effect on Hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${colorClasses.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;