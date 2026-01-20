//Готово
const eventEmitter = require("events");
const { add, subtract } = require("./add.js");
const { myltyply, devision } = require("./multiply.js");

const emitter = new eventEmitter();
const data = {
      operation: process.argv[4],
      a: Number(process.argv[2]),
      b: Number(process.argv[3]),
};

const operations = {
      "+": { event: "add", func: add },
      "-": { event: "subtract", func: subtract },
      "*": { event: "myltyply", func: myltyply },
      "/": { event: "devision", func: devision }
};

if (operations[data.operation]) {
      const op = operations[data.operation];
      const handler = () => console.log(op.func(data.a, data.b));
      emitter.on(op.event, handler);
      emitter.emit(op.event);
      emitter.removeListener(op.event, handler);
} else {
      console.log("Неизвестная операция");
}
