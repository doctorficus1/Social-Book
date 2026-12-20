import { createSlice, nanoid } from '@reduxjs/toolkit'

const sampleText = 'Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно тёплой.'

const initialState = {
  posts: [
    {
      id: 'post-1',
      text: sampleText,
      comments: [
        { id: 'comment-3', text: 'Первый комментарий о выше сказанном посте ...' },
        { id: 'comment-4', text: 'Второй комментарий о выше сказанном посте ...' },
      ],
      commentsOpen: false,
    },
    {
      id: 'post-2',
      text: sampleText,
      comments: [
        { id: 'comment-1', text: 'Первый комментарий о выше сказанном посте ...' },
        { id: 'comment-2', text: 'Второй комментарий о выше сказанном посте ...' },
      ],
      commentsOpen: true,
    },
  ],
}

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    addPost: {
      reducer(state, action) {
        state.posts.unshift({ id: action.payload.id, text: action.payload.text, comments: [], commentsOpen: false })
      },
      prepare(text) {
        return { payload: { id: nanoid(), text } }
      },
    },
    updatePost(state, action) {
      const post = state.posts.find(({ id }) => id === action.payload.id)
      if (post) post.text = action.payload.text
    },
    deletePost(state, action) {
      state.posts = state.posts.filter(({ id }) => id !== action.payload)
    },
    toggleComments(state, action) {
      const post = state.posts.find(({ id }) => id === action.payload)
      if (post) post.commentsOpen = !post.commentsOpen
    },
    addComment: {
      reducer(state, action) {
        const post = state.posts.find(({ id }) => id === action.payload.postId)
        if (post) post.comments.push({ id: action.payload.id, text: action.payload.text })
      },
      prepare(postId, text) {
        return { payload: { postId, id: nanoid(), text } }
      },
    },
    deleteComment(state, action) {
      const post = state.posts.find(({ id }) => id === action.payload.postId)
      if (post) post.comments = post.comments.filter(({ id }) => id !== action.payload.commentId)
    },
  },
})

export const { addPost, updatePost, deletePost, toggleComments, addComment, deleteComment } = feedSlice.actions
export default feedSlice.reducer
