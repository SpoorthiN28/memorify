import classes from './Shop.module.css';

export default function Shop({ children }) {
  return (
    <section className={classes.shop}>
      <ul className={classes.products}>{children}</ul>
    </section>
  );
}
