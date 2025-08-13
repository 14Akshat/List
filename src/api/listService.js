const LISTS_API = 'https://apis.ccbp.in/list-creation/lists';

export async function fetchLists() {
  const res = await fetch(LISTS_API);
  if (!res.ok) throw new Error('NETWORK_ERROR');
  const data = await res.json();

  const items = Array.isArray(data) ? data : data.lists || [];
  return items.map(item => ({
    id: item.id,
    name: item.name || item.item_name || item.item_description || `Item ${item.id}`,
    list_number: Number(item.list_number),
    description: item.item_description || `Description for item ${item.id}`
  }));
}
