import { Component } from '../core/Component';

export class ListItem extends Component {
  setup(props) {
    this.props = props;

    this.state = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      amount: props.amount
    };

    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donate-item';

    const $text = document.createElement('span');
    $text.innerHTML = `${this.state.date} - <b>$${this.state.amount}</b>`;

    const $button = document.createElement('button');
    $button.className = 'delete-button';
    $button.textContent = 'Удалить';
    $button.addEventListener('click', this.props.onDelete);

    this.$rootElement.appendChild($text);
    this.$rootElement.appendChild($button);
  }
}