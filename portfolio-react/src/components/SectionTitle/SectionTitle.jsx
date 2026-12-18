import styles from './SectionTitle.module.css';

function SectionTitle({ children, number }) {
  return (
    <div className={styles.wrapper}>
      {number && <span className={styles.number}>{number}</span>}
      <h2 className={styles.title}>{children}</h2>
      <div className={styles.line} />
    </div>
  );
}

export default SectionTitle;
