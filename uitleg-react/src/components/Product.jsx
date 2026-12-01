const Product = ({poductName, price, description}) => {
  return (
    <section>
      <h2>{poductName}</h2>
      <h3>{price}</h3>
      <p>{description}</p>
      <button>Product toevoegen</button>
    </section>
  );
};

export default Product;
