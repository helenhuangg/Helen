import styles from "./FooterPond.module.css";

export default function FooterPond() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.art} />
      <div className={styles.ripples}>
        <span /><span /><span />
      </div>
    </div>
  );
}
