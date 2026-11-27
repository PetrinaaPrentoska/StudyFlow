import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function TaskComments() {
  const { id } = useParams();

  const [comments, setComments] = useState([]);
  const [task, setTask] = useState(null);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchComments = async () => {
    try {
      const [commentsResponse, tasksResponse] = await Promise.all([
        api.get(`/comments/${id}`),
        api.get("/tasks"),
      ]);

      const commentsData =
        commentsResponse.data.comments || commentsResponse.data;

      const tasksData = tasksResponse.data.tasks || tasksResponse.data;

      setComments(commentsData);
      setTask(tasksData.find((item) => item._id === id) || null);
    } catch (err) {
      setError(
        err.response?.data?.message || "Не може да се вчитаат коментарите.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newComment.trim()) return;

    try {
      setSaving(true);
      setError("");

      await api.post("/comments", {
        task: id,
        text: newComment.trim(),
      });

      setNewComment("");
      await fetchComments();
    } catch (err) {
      setError(
        err.response?.data?.message || "Коментарот не може да се зачува.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (commentId) => {
    if (
      !window.confirm(
        "Дали сте сигурни дека сакате да го избришете коментарот?",
      )
    ) {
      return;
    }

    try {
      await api.delete(`/comments/${commentId}`);
      setComments((previous) =>
        previous.filter((comment) => comment._id !== commentId),
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Коментарот не може да се избрише.",
      );
    }
  };

  if (loading) {
    return <div className="loading-message">Се вчитуваат коментарите...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Коментари</h1>
          <p>{task?.title || "Коментари за задачата"}</p>
        </div>
      </div>

      {error && <div className="dashboard-error">{error}</div>}

      <form className="subject-form-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Нов коментар</label>
          <textarea
            rows="3"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Напиши коментар..."
            required
          />
        </div>

        <button
          type="submit"
          className="primary-button"
          disabled={saving || !newComment.trim()}
        >
          {saving ? "Се објавува..." : "Објави коментар"}
        </button>
      </form>

      <div className="comments-list">
        {comments.length === 0 ? (
          <div className="card empty-state">
            Сè уште нема коментари за оваа задача.
          </div>
        ) : (
          comments.map((comment) => (
            <div className="card comment-card" key={comment._id}>
              <div className="comment-header">
                <strong>
                  {comment.author?.firstName || "Корисник"}{" "}
                  {comment.author?.lastName || ""}
                </strong>

                <span>
                  {new Date(comment.createdAt).toLocaleString("mk-MK")}
                </span>
              </div>

              <p>{comment.text}</p>

              <button
                className="delete-button"
                onClick={() => handleDelete(comment._id)}
              >
                Избриши
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TaskComments;
