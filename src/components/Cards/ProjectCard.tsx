import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './ProjectCard.css';

interface ProjectCardProps {
  id: string;
  title: string;
  coverImage: string;
  coverVideo?: string;
  coverVideos?: string[];
  shuffleCover?: boolean;
  hoverVideo?: string;
  top: string;
  left: string;
}

// Fisher-Yates: ordine diverso ad ogni mount, senza ripetizioni consecutive false
const shuffleArray = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  id,
  title,
  coverImage,
  coverVideo,
  coverVideos,
  shuffleCover,
  hoverVideo,
  top,
  left
}) => {

  // 1. Il nostro semaforo
  const isDraggingRef = useRef(false);

  // 1b. Coda di video-copertina (es. Body of Evidence: 1 -> 2; Silenzio/Day-Dream: ordine casuale tra 3)
  const queue = useMemo(() => {
    if (coverVideos && coverVideos.length > 0) {
      return shuffleCover ? shuffleArray(coverVideos) : coverVideos;
    }
    return coverVideo ? [coverVideo] : [];
  }, [coverVideos, coverVideo, shuffleCover]);

  const [queueIndex, setQueueIndex] = useState(0);
  const handleQueueEnded = () => {
    if (queue.length > 1) setQueueIndex((i) => (i + 1) % queue.length);
  };

  // 2. Video che parte solo in hover (desktop), torna alla copertina statica al rilascio
  const [isHovering, setIsHovering] = useState(false);
  const hoverVideoRef = useRef<HTMLVideoElement>(null);

  const handleHoverStart = () => {
    if (!hoverVideo) return;
    setIsHovering(true);
    hoverVideoRef.current?.play().catch(() => {});
  };

  const handleHoverEnd = () => {
    if (!hoverVideo) return;
    setIsHovering(false);
    const v = hoverVideoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <motion.div
      className="card-container"
      style={{ top: top, left: left }}

      drag
      dragMomentum={false}

      whileHover={{ scale: 1.05, zIndex: 100 }}
      whileDrag={{ scale: 1.15, zIndex: 1000, cursor: 'grabbing' }}

      // Framer Motion ignora il touch per gli eventi hover: niente video "incollato" su mobile
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}

      // 2. RESETTA IL SEMAFORO SOLO QUANDO TOCCHI DI NUOVO
      // Usiamo Capture per essere sicuri di prenderlo prima di tutti
      onPointerDownCapture={() => {
        isDraggingRef.current = false;
      }}

      // 3. SE INIZI A MUOVERE, ALZA IL SEMAFORO
      onDragStart={() => {
        isDraggingRef.current = true;
      }}

      // 4. AL CLICK (RILASCIO), CONTROLLA IL SEMAFORO
      // Nota: Non usiamo onDragEnd per resettare.
      onClick={(e) => {
        // Se stavo trascinando, isDraggingRef è ancora TRUE.
        if (isDraggingRef.current) {
          e.stopPropagation(); // Ferma la propagazione
          console.log('Click ignorato dopo il drag');
          return;
        }

        // Se arrivo qui, onDragStart non è mai partito -> È un click vero
        console.log('APRI PROGETTO:', id);
        // onOpen(id);
      }}
    >
      <div className="card-image-wrapper">
        {queue.length > 0 ? (
          <video
            key={queue[queueIndex]}
            src={queue[queueIndex]}
            poster={coverImage}
            autoPlay
            muted
            loop={queue.length === 1}
            onEnded={handleQueueEnded}
            playsInline
            draggable="false"
          />
        ) : hoverVideo ? (
          <>
            <img
              src={coverImage}
              alt={title}
              draggable="false"
              className={isHovering ? 'is-hidden' : ''}
            />
            <video
              ref={hoverVideoRef}
              src={hoverVideo}
              muted
              loop
              playsInline
              draggable="false"
              className={isHovering ? '' : 'is-hidden'}
            />
          </>
        ) : (
          <img
            src={coverImage}
            alt={title}
            draggable="false"
          />
        )}
      </div>

      <div className="card-label">
        {title}
      </div>
    </motion.div>
  );
};

export default ProjectCard;