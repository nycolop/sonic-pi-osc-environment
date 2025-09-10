import { readFileSync } from "fs";
import osc from "osc";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const file = resolve(__dirname, "..", "live_coding", "live_coding.rb");

const commands = readFileSync(file, "utf-8");

const client = new osc.UDPPort({
  localAddress: "127.0.0.1",
  localPort: 57121,
  remoteAddress: "127.0.0.1",
  remotePort: 4560,
});

client.open();

client.on("ready", () => {
  client.send({
    address: "/trigger/prophet",
    args: [{ type: "s", value: commands }],
  });
});
