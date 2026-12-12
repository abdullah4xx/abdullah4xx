/**
 * Two small games, both plain DOM so they stay usable without a framework.
 * Every string is read from data attributes written by the Astro component,
 * which keeps the Arabic and English builds identical in behaviour.
 */

const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
};

const readStore = (key: string): number | null => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? Number(raw) : null;
  } catch {
    return null;
  }
};

const writeStore = (key: string, value: number): void => {
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    /* storage can be unavailable; the game still works */
  }
};

function mountMemory(card: HTMLElement): void {
  const board = card.querySelector<HTMLElement>('[data-board]');
  const movesOut = card.querySelector<HTMLElement>('[data-moves]');
  const bestOut = card.querySelector<HTMLElement>('[data-best]');
  const status = card.querySelector<HTMLElement>('[data-status]');
  const restart = card.querySelector<HTMLButtonElement>('[data-restart]');
  if (!board || !movesOut || !status || !restart) return;

  const winTemplate = card.dataset.win ?? 'Solved in {n} moves.';
  const movesLabel = card.dataset.movesLabel ?? 'moves';
  const bestLabel = card.dataset.bestLabel ?? 'best';
  const storeKey = 'chalk-memory-best';

  const cards = [...board.querySelectorAll<HTMLButtonElement>('.memo')];
  let open: HTMLButtonElement[] = [];
  let matched = 0;
  let moves = 0;
  let locked = false;

  const paintBest = (): void => {
    if (!bestOut) return;
    const best = readStore(storeKey);
    bestOut.textContent = best ? `${bestLabel} ${best}` : '';
  };

  const reset = (): void => {
    open = [];
    matched = 0;
    moves = 0;
    locked = false;
    movesOut.textContent = `0 ${movesLabel}`;
    status.textContent = '';
    card.classList.remove('is-won');
    for (const item of shuffle(cards)) {
      item.classList.remove('is-open', 'is-matched', 'is-wrong');
      item.disabled = false;
      board.append(item);
    }
    paintBest();
  };

  const finish = (): void => {
    card.classList.add('is-won');
    status.textContent = winTemplate.replace('{n}', String(moves));
    const best = readStore(storeKey);
    if (!best || moves < best) writeStore(storeKey, moves);
    paintBest();
  };

  const flip = (item: HTMLButtonElement): void => {
    if (locked || item.classList.contains('is-open') || item.classList.contains('is-matched')) return;
    item.classList.add('is-open');
    open.push(item);
    if (open.length < 2) return;

    moves += 1;
    movesOut.textContent = `${moves} ${movesLabel}`;
    const [first, second] = open;
    if (first && second && first.dataset.pair === second.dataset.pair) {
      first.classList.add('is-matched');
      second.classList.add('is-matched');
      first.disabled = true;
      second.disabled = true;
      open = [];
      matched += 1;
      if (matched === cards.length / 2) finish();
      return;
    }

    locked = true;
    const wrong = open;
    window.setTimeout(() => {
      for (const item of wrong) item.classList.remove('is-open');
      open = [];
      locked = false;
    }, 620);
  };

  board.addEventListener('click', (event) => {
    const target = (event.target as HTMLElement).closest<HTMLButtonElement>('.memo');
    if (target) flip(target);
  });
  restart.addEventListener('click', reset);
  reset();
}

function mountLoop(card: HTMLElement): void {
  const pool = card.querySelector<HTMLElement>('[data-pool]');
  const track = card.querySelector<HTMLElement>('[data-track]');
  const status = card.querySelector<HTMLElement>('[data-status]');
  const restart = card.querySelector<HTMLButtonElement>('[data-restart]');
  const progress = card.querySelector<HTMLElement>('[data-progress]');
  const mistakesOut = card.querySelector<HTMLElement>('[data-mistakes]');
  if (!pool || !track || !status || !restart) return;

  const solvedText = card.dataset.solved ?? 'That is the whole loop.';
  const mistakesLabel = card.dataset.mistakesLabel ?? 'mistakes';
  const slots = [...track.querySelectorAll<HTMLElement>('.puzzle-slot')];
  let next = 1;
  let mistakes = 0;

  const chips = (): HTMLButtonElement[] => [...pool.querySelectorAll<HTMLButtonElement>('.chip-step')];

  const paint = (): void => {
    if (progress) progress.textContent = `${Math.min(next - 1, slots.length)}/${slots.length}`;
    if (mistakesOut) mistakesOut.textContent = `${mistakes} ${mistakesLabel}`;
  };

  const reset = (): void => {
    next = 1;
    mistakes = 0;
    card.classList.remove('is-solved');
    status.textContent = '';
    for (const slot of slots) {
      slot.classList.remove('is-filled');
      const placed = slot.querySelector('.chip-step');
      if (placed) pool.append(placed);
    }
    for (const chip of chips()) {
      chip.disabled = false;
      chip.classList.remove('is-wrong', 'is-placed');
    }
    for (const chip of shuffle(chips())) pool.append(chip);
    paint();
  };

  const place = (chip: HTMLButtonElement): void => {
    const slot = slots[next - 1];
    if (!slot) return;
    chip.classList.add('is-placed');
    chip.disabled = true;
    slot.append(chip);
    slot.classList.add('is-filled');
    next += 1;
    paint();
    if (next > slots.length) {
      card.classList.add('is-solved');
      status.textContent = solvedText;
    }
  };

  pool.addEventListener('click', (event) => {
    const chip = (event.target as HTMLElement).closest<HTMLButtonElement>('.chip-step');
    if (!chip || chip.disabled) return;
    if (Number(chip.dataset.order) === next) {
      place(chip);
      return;
    }
    mistakes += 1;
    paint();
    chip.classList.add('is-wrong');
    window.setTimeout(() => chip.classList.remove('is-wrong'), 480);
  });

  restart.addEventListener('click', reset);
  reset();
}

export function mountGames(root: ParentNode): void {
  const memory = root.querySelector<HTMLElement>('[data-game="memory"]');
  if (memory) mountMemory(memory);
  const loop = root.querySelector<HTMLElement>('[data-game="loop"]');
  if (loop) mountLoop(loop);
}
