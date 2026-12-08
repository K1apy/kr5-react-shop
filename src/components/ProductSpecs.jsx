export default function ProductSpecs({ product }) {
  return (
    <>
      <div
        className="table-wrap product-detail__table"
        tabIndex="0"
        role="region"
        aria-label={`Характеристики: ${product.title}`}
      >
        <table className="data-table data-table--specs">
          <caption>Характеристики: {product.title}</caption>
          <thead>
            <tr>
              <th scope="col">Параметр</th>
              <th scope="col">Значение</th>
            </tr>
          </thead>
          <tbody>
            {product.specs.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="table-cards" aria-labelledby="specs-title">
        <h3 id="specs-title">Характеристики</h3>
        <dl className="spec-list table-card">
          {product.specs.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
