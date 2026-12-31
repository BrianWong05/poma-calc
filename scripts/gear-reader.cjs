// Node stand-in for the page's read(): the same model and scoring on a
// decoded image. NODE_PATH must provide onnxruntime-web (see package-rec.cjs).
const ort = require("onnxruntime-web"),
  GearRec = require("../src/gear/gear-rec"),
  names = require("../data/skill-gear-names.json"),
  { vocab, model } = require("../data/gear-rec-model.js");
const reader = GearRec.reader(vocab, names);
let session;
module.exports = async function read(image, box, variant) {
  ort.env.wasm.numThreads = 1;
  session ??= await ort.InferenceSession.create(Buffer.from(model, "base64"), {
    executionProviders: ["wasm"],
  });
  const input = GearRec.input(image, box, variant);
  const output = (
    await session.run({
      [session.inputNames[0]]: new ort.Tensor("float32", input.data, [1, 3, 48, input.width]),
    })
  )[session.outputNames[0]];
  return (lang, kind, ids) => reader.rank(output.data, output.dims[1], lang, kind, ids);
};
