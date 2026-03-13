// Write your code here
import {Component} from 'react'

import './index.css'

class ClickCounter extends Component {
  state = {count: 0}

  incrementBtn = () => {
    this.setState(prevState => ({count: prevState.count + 1}))
  }

  render() {
    const {count} = this.state
    return (
      <div className="counter-container">
        <h1 className="head">
          The Button has been clicked
          <br />
          <span className="counter-value">{count}</span>times
        </h1>
        <p className="description">Click the button to increase the count</p>
        <button className="button" type="button" onClick={this.incrementBtn}>
          Click Me!
        </button>
      </div>
    )
  }
}

export default ClickCounter
