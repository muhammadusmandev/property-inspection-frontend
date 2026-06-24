
export default function routeNameFormat(name) {
  if (!name) return '';

  let parts = name.split('.');

  // Remove consecutive duplicates
  parts = parts.filter((w, i) => w !== parts[i - 1]);

  // Last segment only
  let last = parts.at(-1);

  const map = {
    list: 'List',
    create: 'Create',
    add: 'Add',
    edit: 'Edit',
    update: 'Update'
  };

  last = map[last.toLowerCase()] || last;

  // Replace underscores and hyphens with spaces
  // Capitalize first letter of each word
  return last
    .replace(/[_-]/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase());
}
