import { ASSETS_BASE_URL } from '../../config/env.js';

function ChatMessage({ role, content }) {
  return (
    <div className={`chat-message chat-message--${role}`}>
      {role === 'assistant' && (
        <img src={`${ASSETS_BASE_URL}/logo.png`} alt="Skikszilcho" className="chat-avatar" />
      )}
      <div className="chat-bubble">{content}</div>
    </div>
  );
}

export default ChatMessage;