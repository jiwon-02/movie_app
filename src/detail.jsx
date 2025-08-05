import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Detail() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [movie, setMovie] = useState();
  console.log(id);
  const getDetail = async () => {
    try {
      const response = await fetch(`https://yts.mx/api/v2/movie_details.json?movie_id=${id}`);
      const json = await response.json();
      console.log(json);
      setMovie(json.data.movie);
      setLoading(false);
    } catch (err) {
      console.error("에러 발생:", err);
    }
  };

  useEffect(() => {
    getDetail();
  }, []);
  console.log("movie :", movie);

  if (loading) {
    return <h1>Loading. . .</h1>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <img
        src={movie.medium_cover_image}
        alt={movie.title}
        style={{ width: '200px', borderRadius: '10px' }}
      />
      <h2>{movie.title}</h2>
      <p>📅 개봉 연도: {movie.year}</p>
      <p>⭐ 평점: {movie.rating}</p>
    </div>
  );
}

export default Detail;
