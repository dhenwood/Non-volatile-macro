import xapi from 'xapi';

const STORE = 'MemoryStore';      // filename of the storage macro
const PREFIX = 'const memory = ';    // keeps the file valid JS if someone opens it

async function readStore() {
  try {
    const res = await xapi.Command.Macros.Macro.Get({ Name: STORE, Content: 'True' });
    return JSON.parse(res.Macro[0].Content.slice(PREFIX.length));
  } catch (e) {
    // First run (or the file is corrupt): create a defaults store
    await setDefaultValues()
    return {};
  }
}

async function writeStore(data) {
  await xapi.Command.Macros.Macro.Save(
    { Name: STORE, Overwrite: 'True' },
    PREFIX + JSON.stringify(data, null, 2)
  );
}


async function readStorage(key) {
  const memory = await readStore()
  let value = memory[key]
  return value
}

async function setDefaultValues(){
  let json = {"Name": "John Doe", "Age": 50}
  await writeStore(json)
}

async function setValue(key, value) {
  const memory = await readStore();
  memory[key] = value;
  await writeStore(memory);
}


//await setValue('Name', 'Jane Doe'); // set specific value
let currentName = await readStorage('Name')
console.log("currentName: " + currentName)
