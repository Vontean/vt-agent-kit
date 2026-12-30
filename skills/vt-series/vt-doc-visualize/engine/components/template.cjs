const fs = require('node:fs');
const path = require('node:path');
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function template(file, values) {
  return fs.readFileSync(file, 'utf8').replace(/\{\{\{(\w+)\}\}\}|\{\{(\w+)\}\}/g, (_, raw, text) => {
    const key = raw || text;
    if (!(key in values)) throw Error(`Missing template value: ${key} (${file})`);
    return raw ? values[key] : escape(values[key]);
  });
}
const component = (name, values) => template(path.join(__dirname, name+'.html'), values);
module.exports = {escape, template, component};
