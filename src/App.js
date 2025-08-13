import { useEffect, useMemo, useState } from 'react';
import { fetchLists } from './api/listService';
import Loader from './components/Loader';
import FailureView from './components/FailureView';
import ListsView from './components/ListView';
import ListCreationView from './components/ListCreationView';
import './css/App.css';

const STATUS = {
  IDLE: 'IDLE',
  LOADING: 'LOADING',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE'
};

export default function App() {
  const [status, setStatus] = useState(STATUS.IDLE);
  const [lists, setLists] = useState([]); // [{id, list_number, items: [{id,name}]}]
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [errorText, setErrorText] = useState('');

  // Creation mode state
  const [creating, setCreating] = useState(false);
  const [draftLeft, setDraftLeft] = useState(null);
  const [draftMid, setDraftMid] = useState(null);
  const [draftRight, setDraftRight] = useState(null);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load() {
    try {
      setStatus(STATUS.LOADING);
      setErrorText('');
      const items = await fetchLists();

      // group by list_number
      const map = new Map();
      items.forEach(it => {
        if (!map.has(it.list_number)) map.set(it.list_number, []);
        map.get(it.list_number).push({ id: it.id, name: it.name, list_number: it.list_number, description: it.description });
      });

      const normalized = Array.from(map.entries())
        .sort((a, b) => a[0] - b[0])
        .map(([listNumber, itemsArr]) => ({
          id: `list-${listNumber}`, // local id string
          list_number: listNumber,
          items: itemsArr
          
        }));

      setLists(normalized);
      setStatus(STATUS.SUCCESS);
    } catch (e) {
      setStatus(STATUS.FAILURE);
    }
  }

  function toggleSelect(id) {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
    setErrorText('');
  }

  function handleCreateClick() {
    if (selectedIds.size !== 2) {
      setErrorText('You should select exactly 2 lists to create a new list');
      return;
    }
    // figure left & right from selected lists (by list_number)
    const sel = [...selectedIds].map(id => lists.find(l => l.id === id));
    const [left, right] = sel.sort((a, b) => a.list_number - b.list_number);
    setDraftLeft({ ...left, items: [...left.items] });
    setDraftRight({ ...right, items: [...right.items] });
    setDraftMid({ id: 'new', list_number: 'New', items: [] });
    setCreating(true);
    setErrorText('');
  }

  // helpers for moves
  const move = (fromSetter, toSetter) => (id) => {
    fromSetter(prev => {
      const idx = prev.items.findIndex(i => i.id === id);
      if (idx === -1) return prev;
      const item = prev.items[idx];
      const nextItems = [...prev.items];
      nextItems.splice(idx, 1);
      const updatedFrom = { ...prev, items: nextItems };
      toSetter(prevTo => ({ ...prevTo, items: [...prevTo.items, item] }));
      return updatedFrom;
    });
  };

  const moveFromLeftToMid  = move(setDraftLeft, setDraftMid);
  const moveFromRightToMid = move(setDraftRight, setDraftMid);
  const moveFromMidToLeft  = move(setDraftMid, setDraftLeft);
  const moveFromMidToRight = move(setDraftMid, setDraftRight);

  function handleCancel() {
    // discard
    setCreating(false);
    setDraftLeft(null);
    setDraftMid(null);
    setDraftRight(null);
  }

  function handleUpdate() {
    // commit: left & right become updated items, add new list (mid) between them
    // produce a new list_number = max + 1
    const maxNum = lists.reduce((m, l) => Math.max(m, Number(l.list_number)), 0);
    const newNum = maxNum + 1;

    const leftId = draftLeft.id;
    const rightId = draftRight.id;

    const updated = lists.map(l => {
      if (l.id === leftId) {
        return { ...l, items: draftLeft.items.map(it => ({ ...it, list_number: l.list_number })) };
      }
      if (l.id === rightId) {
        return { ...l, items: draftRight.items.map(it => ({ ...it, list_number: l.list_number })) };
      }
      return l;
    });

    const newList = {
      id: `list-${newNum}`,
      list_number: newNum,
      items: draftMid.items.map(it => ({ ...it, list_number: newNum }))
    };

    setLists([...updated, newList]);
    setCreating(false);
    setSelectedIds(new Set()); // reset selection for clarity
    setDraftLeft(null);
    setDraftMid(null);
    setDraftRight(null);
  }

  const selectedTwo = useMemo(
    () => [...selectedIds].map(id => lists.find(l => l.id === id)),
    [selectedIds, lists]
  );

  if (status === STATUS.LOADING) return <Loader />;
  if (status === STATUS.FAILURE) return <FailureView onRetry={load} />;

  if (creating && draftLeft && draftMid && draftRight) {
    return (
      <ListCreationView
        left={draftLeft}
        mid={draftMid}
        right={draftRight}
        onMoveLeftFromMid={moveFromMidToLeft}
        onMoveRightFromMid={moveFromMidToRight}
        onMoveFromLeftToMid={moveFromLeftToMid}
        onMoveFromRightToMid={moveFromRightToMid}
        onCancel={handleCancel}
        onUpdate={handleUpdate}
      />
    );
  }

  return (
    <ListsView
      lists={lists}
      selectedIds={selectedIds}
      onToggleSelect={toggleSelect}
      onCreateNew={handleCreateClick}
      errorText={errorText}
      selectedTwo={selectedTwo}
    />
  );
}
