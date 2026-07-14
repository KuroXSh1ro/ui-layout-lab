import './style.css'
import { categories, layouts } from './layouts.js'

const app = document.querySelector('#app')

let state = {
  view: 'intro',
  layoutId: layouts[0].id,
  device: layouts[0].device,
  controlValues: {},
}

function currentLayout() {
  return layouts.find((l) => l.id === state.layoutId) ?? layouts[0]
}

function initControls(layout) {
  const values = {}
  for (const c of layout.controls ?? []) {
    values[c.id] = c.value
  }
  state.controlValues = values
}

function render() {
  const layout = currentLayout()
  app.innerHTML = `
    <section class="intro ${state.view === 'intro' ? '' : 'hidden'}" aria-label="Giới thiệu">
      <div class="intro-inner">
        <h1 class="brand">Layout <span>Lab</span></h1>
        <p class="intro-lead">Chọn pattern → xem giao diện thật trong khung thiết bị. Học layout bằng mắt, không chỉ bằng lý thuyết.</p>
        <button type="button" class="intro-cta" data-action="enter-lab">Vào phòng lab</button>
        <div class="intro-visual" aria-hidden="true">
          <div class="wire a"></div>
          <div class="wire b"></div>
          <div class="wire c"></div>
          <div class="wire d"></div>
        </div>
      </div>
    </section>

    <div class="lab ${state.view === 'lab' ? 'visible' : ''}">
      <aside class="panel">
        <div class="panel-brand">Layout <span>Lab</span></div>
        <p class="panel-hint">Chọn một layout để xem preview sống. Có thể đổi kích thước thiết bị và chỉnh vài tùy chọn.</p>
        ${renderNav()}
      </aside>
      <section class="stage-wrap">
        <div class="stage-head">
          <div>
            <h1>${layout.title}</h1>
            <p>${layout.blurb}</p>
          </div>
          <div class="device-switch" role="group" aria-label="Kích thước thiết bị">
            ${['desktop', 'tablet', 'phone']
              .map(
                (d) => `
              <button type="button" data-action="set-device" data-device="${d}" class="${state.device === d ? 'active' : ''}">
                ${d === 'desktop' ? 'Desktop' : d === 'tablet' ? 'Tablet' : 'Phone'}
              </button>`,
              )
              .join('')}
          </div>
        </div>

        <div class="viewport">
          <div class="device ${state.device}" id="device-frame">
            <div class="stage-inner" id="preview-root">${layout.html}</div>
          </div>
        </div>

        <div class="meta-bar">
          <p class="tip"><strong>Mẹo:</strong> ${layout.tip}</p>
          <div class="controls">${renderControls(layout)}</div>
        </div>

        <div>
          <button type="button" class="back-intro" data-action="back-intro">← Về intro</button>
        </div>
      </section>
    </div>
  `

  applyControlsToDom()
  bindPreviewInteractions()
}

function renderNav() {
  return categories
    .map((cat) => {
      const items = layouts.filter((l) => l.category === cat.id)
      return `
        <div>
          <p class="cat-label">${cat.label}</p>
          <div class="layout-list">
            ${items
              .map(
                (l) => `
              <button type="button" class="layout-btn ${l.id === state.layoutId ? 'active' : ''}" data-action="select-layout" data-id="${l.id}">
                <strong>${l.title}</strong>
                <small>${l.device === 'phone' ? 'Mobile pattern' : 'Web / app layout'}</small>
              </button>`,
              )
              .join('')}
          </div>
        </div>`
    })
    .join('')
}

function renderControls(layout) {
  if (!layout.controls?.length) {
    return '<span style="color:var(--muted);font-size:0.85rem">Không có tùy chọn thêm</span>'
  }

  return layout.controls
    .map((c) => {
      if (c.type === 'range') {
        return `
          <div class="control">
            <label for="ctrl-${c.id}">${c.label}</label>
            <input id="ctrl-${c.id}" type="range" min="${c.min}" max="${c.max}" value="${state.controlValues[c.id]}" data-control="${c.id}" />
            <span id="ctrl-val-${c.id}">${state.controlValues[c.id]}</span>
          </div>`
      }
      if (c.type === 'segment') {
        return `
          <div class="control">
            <label>${c.label}</label>
            <div class="segment">
              ${c.options
                .map(
                  (o) => `
                <button type="button" data-control="${c.id}" data-value="${o.value}" class="${state.controlValues[c.id] === o.value ? 'active' : ''}">
                  ${o.label}
                </button>`,
                )
                .join('')}
            </div>
          </div>`
      }
      return ''
    })
    .join('')
}

function applyControlsToDom() {
  const layout = currentLayout()
  const root = document.querySelector('#preview-root .demo')
  if (!root) return

  for (const [key, value] of Object.entries(state.controlValues)) {
    if (key === 'cols') {
      root.dataset.cols = String(value)
      const label = document.querySelector('#ctrl-val-cols')
      if (label) label.textContent = String(value)
    } else if (key === 'dir') {
      root.dataset.dir = value
      root.style.justifyContent = state.controlValues.justify || 'space-between'
    } else if (key === 'justify') {
      root.style.justifyContent = value
      if (state.controlValues.dir) root.dataset.dir = state.controlValues.dir
    } else if (key === 'pattern') {
      root.dataset.pattern = value
      const paths = root.querySelectorAll('.scan-overlay path')
      paths.forEach((p) => {
        p.style.animation = 'none'
        void p.getBoundingClientRect()
        p.style.animation = ''
      })
    }
  }

  // flex: apply both if present
  if (layout.id === 'flexbox') {
    root.style.flexDirection = state.controlValues.dir || 'row'
    root.style.justifyContent = state.controlValues.justify || 'space-between'
  }
}

function bindPreviewInteractions() {
  const root = document.querySelector('#preview-root')
  if (!root) return

  root.querySelectorAll('[data-action="toggle-menu"]').forEach((el) => {
    el.addEventListener('click', () => {
      const drawer = root.querySelector('.bg-drawer')
      if (!drawer) return
      drawer.dataset.open = drawer.dataset.open === 'true' ? 'false' : 'true'
    })
  })

  root.querySelectorAll('[data-action="toggle-drawer"]').forEach((el) => {
    el.addEventListener('click', () => {
      const drawer = root.querySelector('.dw')
      if (!drawer) return
      drawer.dataset.open = drawer.dataset.open === 'true' ? 'false' : 'true'
    })
  })

  root.querySelectorAll('.bn-bar button').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('.bn-bar button').forEach((b) => b.classList.remove('active'))
      btn.classList.add('active')
      const title = root.querySelector('.bn-main h2')
      if (title) title.textContent = btn.querySelector('span')?.textContent ?? 'Home'
    })
  })

  root.querySelector('.fab')?.addEventListener('click', () => {
    const list = root.querySelector('.fab-list')
    if (!list) return
    const item = document.createElement('div')
    item.textContent = `Ghi chú mới #${list.children.length + 1}`
    list.prepend(item)
  })
}

app.addEventListener('click', (e) => {
  const t = e.target.closest('[data-action], [data-control]')
  if (!t) return

  const action = t.getAttribute('data-action')
  if (action === 'enter-lab') {
    state.view = 'lab'
    initControls(currentLayout())
    render()
    return
  }
  if (action === 'back-intro') {
    state.view = 'intro'
    render()
    return
  }
  if (action === 'select-layout') {
    const id = t.getAttribute('data-id')
    const next = layouts.find((l) => l.id === id)
    if (!next) return
    state.layoutId = next.id
    state.device = next.device
    initControls(next)
    render()
    return
  }
  if (action === 'set-device') {
    state.device = t.getAttribute('data-device')
    document.querySelector('#device-frame')?.classList.remove('desktop', 'tablet', 'phone')
    document.querySelector('#device-frame')?.classList.add(state.device)
    document.querySelectorAll('.device-switch button').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-device') === state.device)
    })
    return
  }

  const controlId = t.getAttribute('data-control')
  if (controlId && t.tagName === 'BUTTON') {
    state.controlValues[controlId] = t.getAttribute('data-value')
    document.querySelectorAll(`[data-control="${controlId}"]`).forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-value') === state.controlValues[controlId])
    })
    applyControlsToDom()
  }
})

app.addEventListener('input', (e) => {
  const t = e.target
  if (!(t instanceof HTMLInputElement)) return
  const id = t.getAttribute('data-control')
  if (!id) return
  state.controlValues[id] = t.value
  applyControlsToDom()
})

initControls(currentLayout())
render()
