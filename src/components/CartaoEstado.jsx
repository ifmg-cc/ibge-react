import styles from "./CartaoEstado.module.css";

export default function CartaoEstado({ estado, ativo, onClick }) {
  return (
    <button
      type="button"
      className={`${styles.cartao} ${ativo ? styles.ativo : ""}`}
      onClick={onClick}
    >
      <span className={styles.sigla}>{estado.sigla}</span>
      <span className={styles.nome}>{estado.nome}</span>
      <span className={styles.regiao}>{estado.regiao.nome}</span>
    </button>
  );
}
