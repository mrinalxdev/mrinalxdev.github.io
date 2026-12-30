import { DisplayMath, MathToken, Note } from "../../components/article-ui.jsx";

// Draft template for ML posts — copy this file, rename the slug, remove
// `draft: true` below and register it in src/data/blogs.jsx to publish.
// Maths: <MathToken tex="..." /> inline, <DisplayMath tex="..." /> on its
// own line. Sidenotes: <Note id="gd" /> in the text + an entry in `notes`.

export const meta = {
  title: "ML maths template — gradient descent",
  slug: "ml-maths-template",
  date: "2026-12-30",
  description:
    "A draft showing the JSX maths this blog supports: inline and display LaTeX, tables and sidenotes.",
  tags: ["ml"],
  draft: true,
};

export const sections = [
  { id: "the-loss", label: "The loss", level: 2 },
  { id: "one-gradient-step", label: "One gradient step", level: 2 },
  { id: "watching-it-converge", label: "Watching it converge", level: 2 },
];

export const notes = [
  {
    id: "gd",
    index: 1,
    text: "The gradient $\\nabla_\\theta \\mathcal{L}$ is the vector of partial derivatives of the loss with respect to every parameter. It points uphill, which is why we step against it.",
  },
];

export default function MlMathsTemplate() {
  return (
    <>
      <h2 id="the-loss">The loss</h2>
      <p>
        A linear model predicts{" "}
        <MathToken tex="\hat{y} = f_\theta(x) = \theta^\top x" /> and we measure
        how wrong it is with a loss such as the mean squared error over{" "}
        <MathToken tex="n" /> examples:
      </p>
      <DisplayMath tex="\mathcal{L}(\theta) = \frac{1}{n} \sum_{i=1}^{n} \left( f_\theta(x_i) - y_i \right)^2" />
      <p>
        Training is choosing the <MathToken tex="\theta" /> that makes this
        smallest — written{" "}
        <MathToken tex="\theta^* = \arg\min_\theta \mathcal{L}(\theta)" />.
      </p>

      <h2 id="one-gradient-step">One gradient step</h2>
      <p>
        Gradient descent moves against the slope of the loss
        <Note id="gd" />:
      </p>
      <DisplayMath tex="\theta \leftarrow \theta - \eta \, \nabla_\theta \mathcal{L}(\theta)" />
      <p>
        Here <MathToken tex="\eta" /> is the learning rate: too large and the
        iterates diverge, too small and training crawls. For the squared loss
        above, the gradient works out to
      </p>
      <DisplayMath tex="\nabla_\theta \mathcal{L}(\theta) = \frac{2}{n} \sum_{i=1}^{n} \left( f_\theta(x_i) - y_i \right) x_i" />

      <h2 id="watching-it-converge">Watching it converge</h2>
      <table>
        <thead>
          <tr>
            <th>Epoch</th>
            <th>Training loss</th>
            <th>Validation loss</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>2.41</td>
            <td>2.55</td>
          </tr>
          <tr>
            <td>10</td>
            <td>0.83</td>
            <td>0.97</td>
          </tr>
          <tr>
            <td>100</td>
            <td>0.21</td>
            <td>0.34</td>
          </tr>
        </tbody>
      </table>
      <p>
        When the validation column starts rising while training loss keeps
        falling, the model is memorising rather than learning — time to stop,
        shrink the model, or get more data.
      </p>
    </>
  );
}
