// Write your React code here.
import {Component} from 'react'
import './index.css'

class Feedback extends Component {
  state = {
    isFeedbackGiven: false,
  }

  onClickEmoji = () => {
    this.setState({isFeedbackGiven: true})
  }

  renderFeedbackQuestion = () => {
    const {resources} = this.props
    const {emojis} = resources

    return (
      <div className="feedback-container">
        <h1 className="heading">
          How satisfied are you with our customer support performance
        </h1>
        <ul className="emoji-list">
          {emojis.map(each => (
            <li key={each.id}>
              <button
                className="emoji-button"
                type="button"
                onClick={this.onClickEmoji}
              >
                <img
                  src={each.imageUrl}
                  alt={each.name}
                  className="emoji-img"
                />
                <p>{each.name}</p>
              </button>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  renderThankYou = () => {
    const {resources} = this.props

    return (
      <div className="thank-you-container">
        <img
          src={resources.loveEmojiUrl}
          alt="love emoji"
          className="love-emoji"
        />
        <h1>Thank You</h1>
        <p>
          We will use your feedback to improve our customer support performance
        </p>
      </div>
    )
  }

  render() {
    const {isFeedbackGiven} = this.state

    return (
      <div className="app-container">
        {isFeedbackGiven
          ? this.renderThankYou()
          : this.renderFeedbackQuestion()}
      </div>
    )
  }
}

export default Feedback
