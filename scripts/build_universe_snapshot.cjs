/* Build-time execution of the same public-data adapter used by the Pages route. */
const fs = require("node:fs/promises");
const path = require("node:path");
const vm = require("node:vm");
const [checkout, daysArg] = process.argv.slice(2);

async function main() {
  const days = Number(daysArg);
  if (!checkout || !Number.isInteger(days) || days < 1 || days > 90) throw Error("Invalid build options");
  const root = path.resolve(checkout);
  const window = {};
  const pending = new Set();
  vm.runInNewContext(await fs.readFile(path.join(__dirname,"../universe/public-data.js"), "utf8"), {
    window, AbortSignal, fetch: async url => {
      const name = url.split(/(?:\/main\/|@main\/)/)[1];
      const absolute = path.resolve(root, name || "");
      if (!name || !absolute.startsWith(root + path.sep) || /\.enc$/i.test(name)) {
        throw Error("Not a public input: " + name);
      }
      pending.add(name);
      return {ok:true,text:()=>fs.readFile(absolute,"utf8")};
    }
  });
  const api = window.KPU_PUBLIC;
  const [manifest,kb] = await Promise.all([api.getManifest(),api.loadKB()]);
  manifest.days = manifest.days.slice(-days);
  if (!manifest.days.length) throw Error("No public ranked snapshots");
  const archive = Object.fromEntries(await Promise.all(manifest.days.map(async ({date})=>[date,await api.loadDay(date)])));
  process.stderr.write("Read " + pending.size + " public inputs\n");
  process.stdout.write(JSON.stringify({manifest,kb,archive}));
}
main().catch(e => { console.error(e); process.exitCode=1; });
