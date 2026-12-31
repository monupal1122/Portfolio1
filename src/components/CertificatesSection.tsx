import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Award, Maximize2, X } from "lucide-react";
import {
  certificateCards,
  type CertificateCardItem,
} from "@/data/portfolioData";

const CertificateCard = ({
  certificate,
  index,
  onPreview,
}: {
  certificate: CertificateCardItem;
  index: number;
  onPreview: (certificate: CertificateCardItem) => void;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      onClick={() => onPreview(certificate)}
      className="group glass-card-hover overflow-hidden cursor-pointer flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-video bg-secondary/40">
        <img
          src={certificate.image}
          alt={certificate.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-lg">
            <Maximize2 className="w-3.5 h-3.5" />
            View Full Size
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-xl font-semibold group-hover:text-primary transition-colors">
            {certificate.title}
          </h3>
          <Award className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        </div>
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
          {certificate.description}
        </p>
        <div className="pt-3 border-t border-border/50 flex justify-between items-center text-xs text-muted-foreground">
          <span>
            Issued by:{" "}
            <span className="text-foreground font-medium">
              {certificate.issuer}
            </span>
          </span>
          <span className="text-primary font-semibold">{certificate.date}</span>
        </div>
      </div>
    </motion.div>
  );
};

const CertificatesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedCert, setSelectedCert] = useState<CertificateCardItem | null>(
    null
  );

  return (
    <section id="certificates" className="py-24 lg:py-28 relative" ref={ref}>
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-eyebrow">Achievements</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            Certifi<span className="gradient-text">cates</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Recognitions earned through hackathons, intensive MERN training, and
            continuous frontend learning.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certificateCards.map((certificate, index) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              index={index}
              onPreview={setSelectedCert}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90dvh] overflow-y-auto glass-card bg-card/95 border border-primary/30 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors"
                aria-label="Close certificate preview"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full max-h-[75vh] object-contain bg-background"
              />
              <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-border/60">
                <div>
                  <h3 className="font-display font-semibold text-lg">
                    {selectedCert.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedCert.issuer}
                  </p>
                </div>
                <span className="text-sm font-semibold text-primary">
                  {selectedCert.date}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificatesSection;
