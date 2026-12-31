// Roda Python fora da thread da página. Quem chama pode encerrar o worker a
// qualquer momento, e é assim que um laço infinito do aluno é interrompido.
import { loadPyodide } from "/pyodide/pyodide.mjs";

const ready = loadPyodide({ indexURL: "/pyodide/" });
ready.then(
  () => postMessage({ type: "ready" }),
  (error) => postMessage({ type: "failed", message: String(error) }),
);

onmessage = async ({ data }) => {
  const py = await ready;
  py.runPython(data.runner);
  const run = py.globals.get("executar");
  const result = run(...data.args);
  run.destroy();
  postMessage({ type: "result", result: JSON.parse(result) });
};
