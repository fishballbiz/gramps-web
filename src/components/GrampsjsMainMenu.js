/*
The dropdown menu for adding objects in the top app bar
*/

import {html, css, LitElement} from 'lit'
import '@material/web/list/list'
import '@material/web/list/list-item'

import {
  mdiFamilyTree,
  mdiFormatListBulleted,
  mdiBookOpenVariant,
  mdiDownload,
} from '@mdi/js'
import {sharedStyles} from '../SharedStyles.js'
import {GrampsjsAppStateMixin} from '../mixins/GrampsjsAppStateMixin.js'
import './GrampsjsIcon.js'

const BASE_DIR = ''

const selectedColor = 'var(--grampsjs-color-icon-selected)'
const defaultColor = 'var(--grampsjs-color-icon-default)'

class GrampsjsAppBar extends GrampsjsAppStateMixin(LitElement) {
  static get styles() {
    return [
      sharedStyles,
      css`
        md-list-item {
          --md-list-item-label-text-color: var(--grampsjs-color-drawer-text);
          --md-list-item-label-text-size: 1rem;
          --md-list-item-label-text-weight: 400;
        }

        md-list-item[selected] {
          --md-list-item-label-text-color: var(--grampsjs-color-icon-selected);
          --md-list-item-label-text-weight: 500;
        }
      `,
    ]
  }

  static get properties() {
    return {
      editMode: {type: Boolean},
      editTitle: {type: String},
      editDialogContent: {type: String},
      saveButton: {type: Boolean},
    }
  }

  constructor() {
    super()
    this.editMode = false
    this.editTitle = ''
    this.editDialogContent = ''
    this.saveButton = false
  }

  _icon(path, isSelected) {
    return html`<grampsjs-icon
      slot="start"
      path="${path}"
      color="${isSelected ? selectedColor : defaultColor}"
    ></grampsjs-icon>`
  }

  render() {
    const p = this.appState.path.page
    return html` <md-list>
      <md-list-item
        type="link"
        href="${BASE_DIR}/people"
        ?selected="${[
          'people',
          'families',
          'events',
          'places',
          'citations',
          'sources',
          'repositories',
          'notes',
        ].includes(p)}"
      >
        ${this._icon(
          mdiFormatListBulleted,
          [
            'people',
            'families',
            'events',
            'places',
            'citations',
            'sources',
            'repositories',
            'notes',
          ].includes(p)
        )}
        ${this._('Lists')}
      </md-list-item>
      <md-list-item
        type="link"
        href="${BASE_DIR}/tree"
        ?selected="${p === 'tree'}"
      >
        ${this._icon(mdiFamilyTree, p === 'tree')} ${this._('Family Tree')}
      </md-list-item>
      <md-list-item
        type="link"
        href="${BASE_DIR}/reports"
        ?selected="${p === 'reports'}"
      >
        ${this._icon(mdiBookOpenVariant, p === 'reports')}
        ${this._('_Reports').replace('_', '')}
      </md-list-item>
      ${this.appState.permissions.canManageUsers
        ? html`
            <md-list-item
              type="link"
              href="${BASE_DIR}/export"
              ?selected="${p === 'export'}"
            >
              ${this._icon(mdiDownload, p === 'export')} ${this._('Export')}
            </md-list-item>
          `
        : ''}
    </md-list>`
  }
}

window.customElements.define('grampsjs-main-menu', GrampsjsAppBar)
