export default function Hero() {
  return (
    <section className="hero">
      <p className="hero-tag">Working Capital · Finance Made Simple</p>
      <h1 className="hero-title">
        Cash <em>Conversion</em> Cycle
      </h1>

      <div className="hero-analogy">
        <span className="hero-analogy-icon">🕯️</span>
        <p>
          Imagine you sell handmade candles. You buy wax, wait for it to become candles,
          wait for a customer to buy them, then wait again for the customer to actually pay you.
          <strong> The Cash Conversion Cycle measures how many days your money is stuck
          in that waiting game.</strong> The shorter, the better — and negative means you get
          paid before you even have to pay your supplier.
        </p>
      </div>

      <p className="hero-desc">
        Press <strong>Play</strong> below to watch a dollar travel through a business. Switch between
        three different business types and see how dramatically the outcome changes.
      </p>

      <div className="hero-formula">
        <div className="formula-row">
          <span className="f-ccc">CCC</span>
          <span className="f-op">=</span>
          <span className="f-dio">DIO</span>
          <span className="f-op">+</span>
          <span className="f-dso">DSO</span>
          <span className="f-op">−</span>
          <span className="f-dpo">DPO</span>
        </div>
        <div className="formula-plain-row">
          <span className="formula-plain-ccc">Days stuck</span>
          <span className="f-op">=</span>
          <span className="formula-plain-dio">Warehouse days</span>
          <span className="f-op">+</span>
          <span className="formula-plain-dso">Days to collect</span>
          <span className="f-op">−</span>
          <span className="formula-plain-dpo">Supplier credit days</span>
        </div>
      </div>
    </section>
  );
}
