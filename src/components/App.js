import { Component } from '../core/Component';
import { Form } from './Form';
import { List } from './List';
import { ListItem } from './ListItem';

export class App extends Component {
  setup() {
    this.state = {
      total: 0,
      donates: []
    };

    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'app';

    const $heading = document.createElement('h1');
    $heading.className = 'total-amount';
    $heading.innerHTML = 'Итого: $<span>0</span>';
    this.$total = $heading.querySelector('span');
    this.$rootElement.appendChild($heading);

    const donateForm = new Form({
      onSubmit: this.onItemCreate.bind(this)
    });
    this.$rootElement.appendChild(donateForm.$rootElement);

    this.donateList = new List({ donates: this.state.donates });
    this.$rootElement.appendChild(this.donateList.$rootElement);
  }

  onItemCreate(amount) {
    const item = new ListItem({
      amount,
      onDelete: () => this.onItemDelete(item)
    });

    this.state.donates.push(item);
    this.state.total += amount;

    this.donateList.addItem(item);
    this.updateTotal();
  }

  onItemDelete(item) {
    
    this.state.donates = this.state.donates.filter(d => d !== item);
    
    this.state.total -= item.state.amount;
    
    item.$rootElement.remove();
    
    this.updateTotal();
  }

  updateTotal() {
    this.$total.textContent = this.state.total;
  }
}
