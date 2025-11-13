import ReactMarkdown from 'react-markdown'
import reactGFM from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight';

import styles from "./ChatItem.module.css";
import 'highlight.js/styles/atom-one-dark.css';

import botIcon from "/logos/bot.png";
import { useAuth } from "../../context/context";

type Props = {
  content: string;
  role: string;
};

const ChatItem = (props: Props) => {
  const auth = useAuth();

  // Safe avatar text generation
  const getAvatarText = () => {
    if (!auth?.user?.name) return 'U';
    
    const nameParts = auth.user.name.split(' ');
    if (nameParts.length >= 2) {
      // First letter of first name + first letter of last name
      return nameParts[0][0] + nameParts[1][0];
    } else if (nameParts.length === 1 && nameParts[0].length >= 2) {
      // First two letters of single name
      return nameParts[0].substring(0, 2);
    } else {
      // Fallback
      return 'U';
    }
  };

  const botMsg = (
    <div className={`${styles.parent} ${styles.bot_parent}`}>
      <div className={`${styles.avatar}`}>
        <img src={botIcon} alt='chat bot icon'></img>
      </div>
      <div className={`${styles.msg} markdown-body`}>
        <ReactMarkdown 
          remarkPlugins={[reactGFM]} 
          rehypePlugins={[rehypeHighlight]}
        >  
          {props.content || 'No content'}
        </ReactMarkdown>
      </div>
    </div>
  );

  const userMsg = (
    <div className={`${styles.parent} ${styles.user_parent}`}>
      <div className={`${styles.avatar} ${styles.user_avatar}`}>
        {getAvatarText()}
      </div>
      <div className={styles.msg}>
        <p>{props.content || 'No content'}</p>
      </div>
    </div>
  );

  return (
    <>
      {props.role === "assistant" && botMsg}
      {props.role === "user" && userMsg}
    </>
  );
};

export default ChatItem;