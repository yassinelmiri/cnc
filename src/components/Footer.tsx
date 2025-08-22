import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Mail, Phone, MapPin, Instagram, Facebook, Heart } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    'Nos créations',
    'Catégories',
    'Personnalisation',
    'FAQ',
    'Témoignages',
    'Contact'
  ];

  const services = [
    'Néons LED personnalisés',
    'Installation à domicile',
    'Livraison express 48h',
    'Garantie 2 ans',
    'Devis gratuit',
    'Support technique'
  ];

  return (
    <footer className="bg-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #ff0080 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, #00ffff 0%, transparent 50%)`,
            backgroundSize: '400% 400%',
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-1"
            >
              {/* Logo */}
              <div className="flex items-center space-x-2 mb-6">
                <div className="relative">
                  <Zap className="w-8 h-8 text-pink-500" />
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    <Zap className="w-8 h-8 text-pink-300 opacity-50" />
                  </motion.div>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
                  NeonCraft
                </span>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">
                Créateur de néons LED personnalisés au Maroc depuis 2020. 
                Nous transformons vos idées en lumière avec passion et savoir-faire marocain.
              </p>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold text-white mb-6">Liens rapides</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-gray-400 hover:text-pink-400 transition-colors duration-300 flex items-center group"
                    >
                      <span className="w-2 h-2 bg-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-2"></span>
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-white mb-6">Nos services</h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <motion.li
                    key={service}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-gray-400 flex items-center"
                  >
                    <span className="w-1 h-1 bg-cyan-400 rounded-full mr-3"></span>
                    {service}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-white mb-6">Contact</h3>
              <div className="space-y-4">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center text-gray-400"
                >
                  <Phone className="w-5 h-5 text-pink-400 mr-3" />
                  <span>+212 612 441 246</span>
                </motion.div>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center text-gray-400"
                >
                  <Mail className="w-5 h-5 text-cyan-400 mr-3" />
                  <span>contact@neoncraft.ma</span>
                </motion.div>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start text-gray-400"
                >
                  <MapPin className="w-5 h-5 text-purple-400 mr-3 mt-0.5" />
                  <div>
                    <div>Boulevard Zerktouni</div>
                    <div>Casablanca, Maroc</div>
                  </div>
                </motion.div>
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300"
              >
                Créer mon néon
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="border-t border-gray-800"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center text-gray-400 text-sm">
                <span>© 2024 NeonCraft. Tous droits réservés.</span>
              </div>
              
              <div className="flex items-center gap-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-300">
                  Mentions légales
                </a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                  Politique de confidentialité
                </a>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300">
                  CGV
                </a>
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center text-gray-400 text-sm"
              >
                <span>Fait avec</span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="mx-2"
                >
                  <Heart className="w-4 h-4 text-pink-500 fill-current" />
                </motion.div>
                <span>en France</span>
                <span>au Maroc</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;