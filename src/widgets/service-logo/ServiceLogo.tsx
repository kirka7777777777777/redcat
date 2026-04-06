import styles from "./ServiceLogo.module.scss";

export const ServiceLogo = () => {
  return (
    <div className={styles.serviceLogo}>
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path 
          d="M60 90L0 120V90L60 60V90ZM120 90L60 120V90L120 60V90ZM60 30V60L0 30V0L60 30ZM120 30V60L60 30V0L120 30Z" 
          fill="#E92D0A"
        />
      </svg>
    </div>
  );
};