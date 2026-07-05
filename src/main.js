import './style.css'

class Node {
  constructor(value) {
    this.value = value
    this.next = null
  }
}

class LinkedList {
  constructor() {
    this.head = null
    this.size = 0
  }

  append(value) {
    const node = new Node(value)
    if (!this.head) {
      this.head = node
    } else {
      let current = this.head
      while (current.next) {
        current = current.next
      }
      current.next = node
    }
    this.size += 1
  }

  prepend(value) {
    const node = new Node(value)
    node.next = this.head
    this.head = node
    this.size += 1
  }

  insertAt(index, value) {
    if (index < 0 || index > this.size) {
      throw new Error('Индекс вне диапазона')
    }
    if (index === 0) {
      this.prepend(value)
      return
    }
    const node = new Node(value)
    let current = this.head
    let previous = null
    let currentIndex = 0
    while (currentIndex < index) {
      previous = current
      current = current.next
      currentIndex += 1
    }
    previous.next = node
    node.next = current
    this.size += 1
  }

  removeAt(index) {
    if (index < 0 || index >= this.size || !this.head) {
      throw new Error('Индекс вне диапазона')
    }
    if (index === 0) {
      this.head = this.head.next
      this.size -= 1
      return
    }
    let current = this.head
    let previous = null
    let currentIndex = 0
    while (currentIndex < index) {
      previous = current
      current = current.next
      currentIndex += 1
    }
    previous.next = current.next
    this.size -= 1
  }

  removeValue(value) {
    if (!this.head) {
      return false
    }
    if (this.head.value === value) {
      this.head = this.head.next
      this.size -= 1
      return true
    }
    let current = this.head
    while (current.next) {
      if (current.next.value === value) {
        current.next = current.next.next
        this.size -= 1
        return true
      }
      current = current.next
    }
    return false
  }

  find(value) {
    let current = this.head
    let index = 0
    while (current) {
      if (current.value === value) {
        return index
      }
      current = current.next
      index += 1
    }
    return -1
  }

  toArray() {
    const result = []
    let current = this.head
    while (current) {
      result.push(current.value)
      current = current.next
    }
    return result
  }

  clear() {
    this.head = null
    this.size = 0
  }
}

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="page-shell">
    <section class="hero-panel">
      <p class="eyebrow">Связный список</p>
      <h1>Интерактивный линейный связный список</h1>
      <p class="description">Добавляйте узлы, удаляйте по индексу или значению, ищите элементы и просматривайте структуру списка.</p>
    </section>

    <section class="controls-panel">
      <div class="inputs-row">
        <label>
          Значение
          <input id="valueInput" type="number" placeholder="например 42" />
        </label>
        <label>
          Индекс
          <input id="indexInput" type="number" min="0" placeholder="0" />
        </label>
      </div>

      <div class="buttons-row">
        <button data-action="append">Добавить в конец</button>
        <button data-action="prepend">Добавить в начало</button>
        <button data-action="insert">Вставить по индексу</button>
      </div>

      <div class="buttons-row">
        <button data-action="removeAt">Удалить по индексу</button>
        <button data-action="removeValue">Удалить по значению</button>
        <button data-action="find">Найти значение</button>
      </div>

      <div class="buttons-row small">
        <button data-action="clear" class="ghost">Очистить список</button>
        <button data-action="seed" class="ghost">Пример</button>
      </div>
    </section>

    <section id="status" class="status" aria-live="polite">Список пуст.</section>
    <section id="listView" class="list-view"></section>
  </main>
`

const list = new LinkedList()
const valueInput = document.querySelector('#valueInput')
const indexInput = document.querySelector('#indexInput')
const status = document.querySelector('#status')
const listView = document.querySelector('#listView')

function setStatus(message) {
  status.textContent = message
}

function renderList() {
  const values = list.toArray()
  if (values.length === 0) {
    listView.innerHTML = '<div class="empty-state">Список пуст</div>'
    return
  }
  listView.innerHTML = values
    .map(
      (value, index) => `
        <div class="node-card">
          <span class="node-index">${index}</span>
          <div class="node-body">
            <span class="node-value">${value}</span>
            <span class="node-arrow">${index < values.length - 1 ? '→' : '∅'}</span>
          </div>
        </div>
      `
    )
    .join('')
}

function parseInput(input, name) {
  const value = input.value.trim()
  if (!value) {
    throw new Error(`Введите ${name}`)
  }
  const number = Number(value)
  if (!Number.isFinite(number)) {
    throw new Error(`${name} должно быть числом`)
  }
  return number
}

function handleAction(action) {
  try {
    switch (action) {
      case 'append': {
        const value = parseInput(valueInput, 'значение')
        list.append(value)
        setStatus(`Добавлен узел ${value} в конец`)
        break
      }
      case 'prepend': {
        const value = parseInput(valueInput, 'значение')
        list.prepend(value)
        setStatus(`Добавлен узел ${value} в начало`)
        break
      }
      case 'insert': {
        const value = parseInput(valueInput, 'значение')
        const index = parseInput(indexInput, 'индекс')
        list.insertAt(index, value)
        setStatus(`Вставлен узел ${value} по индексу ${index}`)
        break
      }
      case 'removeAt': {
        const index = parseInput(indexInput, 'индекс')
        list.removeAt(index)
        setStatus(`Удалён узел по индексу ${index}`)
        break
      }
      case 'removeValue': {
        const value = parseInput(valueInput, 'значение')
        const removed = list.removeValue(value)
        setStatus(removed ? `Удалён узел со значением ${value}` : `Значение ${value} не найдено`)
        break
      }
      case 'find': {
        const value = parseInput(valueInput, 'значение')
        const index = list.find(value)
        setStatus(index >= 0 ? `Значение ${value} найдено по индексу ${index}` : `Значение ${value} не найдено`)
        break
      }
      case 'clear': {
        list.clear()
        setStatus('Список очищен')
        break
      }
      case 'seed': {
        list.clear()
        ;[10, 20, 30].forEach((item) => list.append(item))
        setStatus('Добавлен примерный список: 10 → 20 → 30')
        break
      }
      default:
        break
    }
  } catch (error) {
    setStatus(error.message || 'Ошибка')
  }
  renderList()
}

document.querySelectorAll('button[data-action]').forEach((button) => {
  button.addEventListener('click', () => handleAction(button.dataset.action))
})

renderList()
