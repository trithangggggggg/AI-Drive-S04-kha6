// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function add(args) {
  let titleArgs = args;
  let due;
  const hanIndex = args.indexOf('--han');
  if (hanIndex !== -1) {
    if (hanIndex === args.length - 1) fail('Thiếu giá trị sau --han.');
    if (hanIndex !== args.length - 2) fail('Tùy chọn --han và ngày phải ở cuối lệnh.');
    titleArgs = args.slice(0, hanIndex);
    due = args[hanIndex + 1];
    if (!validDate(due)) fail(`Ngày hạn không hợp lệ: "${due}".`);
  }
  const title = titleArgs.join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false };
  if (due) task.due = due;
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(`Đã thêm #${task.id}: ${task.title}${due ? ` (hạn ${due})` : ''}`);
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    const han = t.due ? ` (hạn ${t.due})` : '';
    console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${han}`);
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function today() {
  const date = new Date();
  const pad = value => String(value).padStart(2, '0');
  return `${String(date.getFullYear()).padStart(4, '0')}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function due(args) {
  if (args.length > 1) fail('Cách dùng: node todo.js due [<ngày>].');
  const date = args.length === 0 ? today() : args[0];
  if (!validDate(date)) fail(`Ngày truy vấn không hợp lệ: "${date}".`);
  const tasks = load().tasks
    .filter(task => !task.done && task.due && task.due <= date)
    .sort((a, b) => a.due.localeCompare(b.due) || a.id - b.id);
  if (tasks.length === 0) {
    console.log('Không có việc đến hạn.');
    return;
  }
  for (const task of tasks) {
    const overdue = task.due < date ? ', quá hạn' : '';
    console.log(`#${task.id} [ ] ${task.title} (hạn ${task.due}${overdue})`);
  }
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done, due };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" | list | done <số> | due [<ngày>]');
}
commands[command](args);
