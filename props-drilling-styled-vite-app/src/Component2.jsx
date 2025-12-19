
import Component3 from "./Component3";

export default function Component2(props) {
  return (
    <div className="card muted">
      <h2>Component 2 (forwards props)</h2>
      <Component3 {...props} />
    </div>
  );
}
