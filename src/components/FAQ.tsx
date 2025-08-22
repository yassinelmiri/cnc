import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Quels sont les délais de livraison ?',
      answer: 'Nos délais de livraison standard sont de 5-7 jours ouvrés pour les créations personnalisées. Nous proposons également une option express 48h pour les commandes urgentes (supplément de 30%). Tous nos néons sont fabriqués à la main dans notre atelier à Casablanca.'
    },
    {
      question: 'Puis-je créer un néon avec mon propre design ?',
      answer: 'Absolument ! Nous acceptons tous types de designs personnalisés : logos d\'entreprise, dessins originaux, typographies spéciales, formes complexes... Notre équipe de designers vous accompagne pour optimiser votre projet et vous propose des conseils techniques pour un rendu optimal.'
    },
    {
      question: 'Offrez-vous une garantie ?',
      answer: 'Oui, tous nos néons LED sont garantis 2 ans contre les défauts de fabrication. Cette garantie couvre les composants électroniques, les LED et la structure. En cas de problème, nous remplaçons ou réparons gratuitement votre néon. De plus, nos LED ont une durée de vie estimée à 50 000 heures.'
    },
    {
      question: 'Les néons LED consomment-ils beaucoup d\'électricité ?',
      answer: 'Non, nos néons LED sont très économiques ! Ils consomment jusqu\'à 90% moins d\'énergie que les néons traditionnels. Un néon moyen de 50cm consomme environ 10W, soit moins qu\'une ampoule classique. Vous pouvez les laisser allumés 24h/24 pour moins de 20 DHS par mois.'
    },
    {
      question: 'Peut-on utiliser les néons en extérieur ?',
      answer: 'Oui, nous proposons des néons étanches (IP65) spécialement conçus pour l\'extérieur. Ils résistent à la pluie, aux UV et aux variations de température. Parfaits pour les enseignes, terrasses, jardins ou façades. Nous fournissons également les supports et fixations adaptés.'
    },
    {
      question: 'Comment installer mon néon ?',
      answer: 'L\'installation est très simple ! Chaque néon est livré avec un kit complet : supports de fixation, vis adaptées et notice détaillée. La plupart des installations se font en moins de 15 minutes. Pour les projets complexes, nous proposons un service d\'installation à domicile dans tout Casablanca et les villes avoisinantes.'
    },
    {
      question: 'Proposez-vous des variateurs ou télécommandes ?',
      answer: 'Oui ! Tous nos néons peuvent être équipés d\'un variateur d\'intensité et/ou d\'une télécommande. Vous pouvez ainsi ajuster la luminosité, programmer des horaires d\'allumage/extinction, ou même synchroniser plusieurs néons. Options disponibles lors de la commande.'
    },
    {
      question: 'Quelles sont les dimensions possibles ?',
      answer: 'Nous réalisons des néons de toutes tailles ! De 10cm pour les petits objets déco jusqu\'à 3 mètres pour les enseignes. Les dimensions dépendent de votre design et de l\'usage prévu. Notre configurateur en ligne vous aide à visualiser les différentes tailles possibles.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gradient-to-br from-black to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <HelpCircle className="w-8 h-8 text-pink-400" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Questions Fréquentes
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Trouvez rapidement les réponses à vos questions les plus courantes
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden"
            >
              <motion.button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-700/20 transition-colors duration-300"
                whileHover={{ scale: 1.01 }}
              >
                <h3 className="text-lg md:text-xl font-semibold text-white pr-4">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-pink-400" />
                  ) : (
                    <Plus className="w-6 h-6 text-pink-400" />
                  )}
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      <motion.div
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -10, opacity: 0 }}
                        transition={{ duration: 0.2, delay: 0.1 }}
                        className="w-full h-px bg-gradient-to-r from-pink-500 to-cyan-500 mb-4"
                      />
                      <motion.p
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -10, opacity: 0 }}
                        transition={{ duration: 0.2, delay: 0.15 }}
                        className="text-gray-300 leading-relaxed"
                      >
                        {faq.answer}
                      </motion.p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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
          <p className="text-gray-300 mb-6">
            Vous ne trouvez pas la réponse à votre question ?
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-full text-lg hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300"
          >
            Contactez notre équipe
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;