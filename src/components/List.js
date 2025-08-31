import { Component } from '../core/Component';
import { ListItem } from './ListItem';

export class List extends Component {
  setup(props) {
    this.props = props;

    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donates-container';

    const $title = document.createElement('h2');
    $title.className = 'donates-container__title';
    $title.textContent = 'Список донатов';
    this.$rootElement.appendChild($title);

    this.$listContainer = document.createElement('div');
    this.$listContainer.className = 'donates-container__donates';
    this.$rootElement.appendChild(this.$listContainer);

    this.renderList();
  }

  renderList() {
    this.$listContainer.innerHTML = '';
    this.props.donates.forEach(donate => {
      this.$listContainer.appendChild(donate.$rootElement);
    });
  }

  addItem(item) {
    this.$listContainer.appendChild(item.$rootElement);
  }
}