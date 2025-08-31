import { Component } from '../core/Component';
import { Button } from './Button';

export class YourComponent extends Component {
  setup(props) {
    this.state = {
      counter: 0,
      
    }
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'component';

    const $heading = document.createElement('h1');
    $heading.textContent = `${props.heading}: ${this.state.counter}`;
    this.$heading = $heading;

    this.$rootElement.appendChild($heading);

    const $button = document.createElement('button');
    $button.textContent = 'Увеличить счетчик';

     const incrementButton = new Button({ 
      text: 'Увеличить счетчик', 
      onClick: this.handleClick.bind(this) 
    });
     this.$rootElement.appendChild(incrementButton.$rootElement);
  }


  handleClick(event) {
    this.state.counter++;
   this.$heading.textContent = `${this.props.heading}: ${this.state.counter}`;
  }
}