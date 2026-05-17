"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import type { Service } from "@/entities/service";
import styles from "./OtherServices.module.scss";

interface OtherServicesProps {
  services: Service[];
  currentSlug: string;
}

export const OtherServices = ({ services, currentSlug }: OtherServicesProps) => {
  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    
    let isDown = false;
    let startX: number;
    let scrollLeft: number;
    let lastTimestamp = 0;
    
    const preventSelection = (e: Event) => {
      e.preventDefault();
    };
    
    const onMouseDown = (e: MouseEvent) => {
      isDown = true;
      startX = e.pageX - grid.offsetLeft;
      scrollLeft = grid.scrollLeft;
      grid.style.cursor = 'grabbing';
      grid.style.userSelect = 'none';
      
      document.addEventListener('selectstart', preventSelection);
    };
    
    const onMouseLeave = () => {
      isDown = false;
      grid.style.cursor = 'grab';
      grid.style.userSelect = '';
      document.removeEventListener('selectstart', preventSelection);
    };
    
    const onMouseUp = () => {
      isDown = false;
      grid.style.cursor = 'grab';
      grid.style.userSelect = '';
      document.removeEventListener('selectstart', preventSelection);
    };
    
    const onMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
    
      if (lastTimestamp && Date.now() - lastTimestamp < 16) return;
      lastTimestamp = Date.now();
      
      const x = e.pageX - grid.offsetLeft;
      const walk = (x - startX) * 1.2;
      grid.scrollLeft = scrollLeft - walk;
    };
    
    grid.addEventListener('mousedown', onMouseDown);
    grid.addEventListener('mouseleave', onMouseLeave);
    grid.addEventListener('mouseup', onMouseUp);
    grid.addEventListener('mousemove', onMouseMove);
    grid.style.cursor = 'grab';
    
    return () => {
      grid.removeEventListener('mousedown', onMouseDown);
      grid.removeEventListener('mouseleave', onMouseLeave);
      grid.removeEventListener('mouseup', onMouseUp);
      grid.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('selectstart', preventSelection);
    };
  }, []);

  const otherServices = services
    .filter((s) => s.slug !== currentSlug)
    .slice(0, 3);

  if (otherServices.length === 0) return null;

  return (
    <section className={styles.otherServices}>
      <div className={styles.container}>
        <h2 className={styles.title}>Другие услуги</h2>
        <div className={styles.grid} ref={gridRef}>
          {otherServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ service }: { service: Service }) => {
  const description = service.short_description 
    ? service.short_description.slice(0, 120) 
    : "Полный цикл разработки и внедрения цифровых продуктов.";

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>{service.name}</h3>
        {service.tags && service.tags.length > 0 && (
          <div className={styles.cardTags}>
            {service.tags.slice(0, 2).map((tag) => (
              <span key={tag.id} className={styles.tag}>{tag.name}</span>
            ))}
          </div>
        )}
      </div>
      <p className={styles.cardDescription}>{description}</p>
      <Link href={`/services/${service.slug}`} className={styles.cardLink}>
        подробнее 
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </Link>
    </div>
  );
};