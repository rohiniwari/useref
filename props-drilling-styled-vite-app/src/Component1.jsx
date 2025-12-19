
import Component2 from "./Component2";

export default function Component1() {
  const a = "Apple";
  const b = "Ball";
  const c = "Cat";
  const d = "Dog";
  const e = "Elephant";
  const f = "Fish";

  return (
    <div className="card">
      <h2>Component 1</h2>
      <Component2 a={a} b={b} c={c} d={d} e={e} f={f} />
    </div>
  );
}
