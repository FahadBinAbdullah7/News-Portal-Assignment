const API_URL = 'http://localhost:3001';

// Users API
export const getUsers = async () => {
  const response = await fetch(`${API_URL}/users`);
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  return response.json();
};

export const getUserById = async (id) => {
  const response = await fetch(`${API_URL}/users/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch user');
  }
  return response.json();
};

// News API
export const getAllNews = async () => {
  const response = await fetch(`${API_URL}/news?_sort=id&_order=desc`);
  if (!response.ok) {
    throw new Error('Failed to fetch news');
  }
  return response.json();
};

export const getNewsById = async (id) => {
  const response = await fetch(`${API_URL}/news/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch news item');
  }
  return response.json();
};

export const createNews = async (newsData) => {
  const response = await fetch(`${API_URL}/news`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...newsData,
      created_at: new Date().toISOString(),
      comments: []
    }),
  });
  if (!response.ok) {
    throw new Error('Failed to create news');
  }
  return response.json();
};

export const updateNews = async (id, newsData) => {
  const response = await fetch(`${API_URL}/news/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newsData),
  });
  if (!response.ok) {
    throw new Error('Failed to update news');
  }
  return response.json();
};

export const deleteNews = async (id) => {
  const response = await fetch(`${API_URL}/news/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete news');
  }
  return response.json();
};

export const addComment = async (newsId, comment) => {
  // First, get the current news item
  const news = await getNewsById(newsId);
  
  // Generate a new comment ID
  const newCommentId = news.comments.length > 0 
    ? Math.max(...news.comments.map(c => c.id)) + 1 
    : 1;
  
  // Create the new comment object
  const newComment = {
    id: newCommentId,
    ...comment,
    created_at: new Date().toISOString()
  };
  
  // Update the news item with the new comment
  const updatedComments = [...news.comments, newComment];
  
  return updateNews(newsId, { comments: updatedComments });
};

export const deleteComment = async (newsId, commentId) => {
  // Get the current news item
  const news = await getNewsById(newsId);
  
  // Filter out the comment to delete
  const updatedComments = news.comments.filter(c => c.id !== commentId);
  
  // Update the news item with the filtered comments
  return updateNews(newsId, { comments: updatedComments });
};
