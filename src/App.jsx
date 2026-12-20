import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addComment, addPost, deleteComment, deletePost, toggleComments, updatePost } from './features/feed/feedSlice'

function PostComposer() {
  const dispatch = useDispatch()
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const value = text.trim()
    if (!value) return
    dispatch(addPost(value))
    setText('')
  }

  return (
    <form className="post-composer" onSubmit={handleSubmit}>
      <input aria-label="Текст новой публикации" maxLength={500} onChange={(event) => setText(event.target.value)} placeholder="Новый пост ..." value={text} />
      <button className="button button--blue" disabled={!text.trim()} type="submit">Добавить</button>
    </form>
  )
}

function EditPostDialog({ post, onClose }) {
  const dispatch = useDispatch()
  const [text, setText] = useState(post.text)

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function handleSubmit(event) {
    event.preventDefault()
    const value = text.trim()
    if (!value) return
    dispatch(updatePost({ id: post.id, text: value }))
    onClose()
  }

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <form aria-labelledby="edit-dialog-title" aria-modal="true" className="edit-dialog" onSubmit={handleSubmit} role="dialog">
        <h2 className="visually-hidden" id="edit-dialog-title">Редактировать публикацию</h2>
        <textarea autoFocus maxLength={500} onChange={(event) => setText(event.target.value)} value={text} />
        <div className="dialog-actions">
          <button className="button button--blue" disabled={!text.trim()} type="submit">Подтвердить</button>
          <button className="button button--pink" onClick={onClose} type="button">Закрыть</button>
        </div>
      </form>
    </div>
  )
}

function CommentList({ post }) {
  const dispatch = useDispatch()
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const value = text.trim()
    if (!value) return
    dispatch(addComment(post.id, value))
    setText('')
  }

  return (
    <div className="comments-panel">
      <form className="comment-composer" onSubmit={handleSubmit}>
        <input aria-label="Текст нового комментария" maxLength={300} onChange={(event) => setText(event.target.value)} placeholder="Новый комментарий ..." value={text} />
        <button className="button button--blue" disabled={!text.trim()} type="submit">Добавить</button>
      </form>
      <ul className="comment-list">
        {post.comments.map((comment) => (
          <li className="comment-row" key={comment.id}>
            <p>{comment.text}</p>
            <button aria-label="Удалить комментарий" className="button button--pink" onClick={() => dispatch(deleteComment({ postId: post.id, commentId: comment.id }))} type="button">Удалить</button>
          </li>
        ))}
      </ul>
      <button className="button button--blue collapse-button" onClick={() => dispatch(toggleComments(post.id))} type="button">Спрятать</button>
    </div>
  )
}

function PostCard({ post, onEdit }) {
  const dispatch = useDispatch()

  return (
    <article className="post-card">
      <p className="post-text">{post.text}</p>
      <div className="post-actions">
        <button className="button button--blue comments-toggle" onClick={() => dispatch(toggleComments(post.id))} type="button">{post.commentsOpen ? 'Спрятать' : 'Комментарии'}</button>
        <span className="comment-count">Количество комментарий - {post.comments.length}</span>
        <div className="post-actions__manage">
          <button className="button button--blue" onClick={() => onEdit(post)} type="button">Изменить</button>
          <button className="button button--pink" onClick={() => dispatch(deletePost(post.id))} type="button">Удалить</button>
        </div>
      </div>
      {post.commentsOpen && <CommentList post={post} />}
    </article>
  )
}

export default function App() {
  const posts = useSelector((state) => state.feed.posts)
  const [editingPost, setEditingPost] = useState(null)

  return (
    <div className="page-shell">
      <main className="main-panel">
        <section aria-label="Публикации" className="feed-column">
          <PostComposer />
          <div className="post-list">{posts.map((post) => <PostCard key={post.id} onEdit={setEditingPost} post={post} />)}</div>
        </section>
      </main>
      {editingPost && <EditPostDialog onClose={() => setEditingPost(null)} post={editingPost} />}
    </div>
  )
}
