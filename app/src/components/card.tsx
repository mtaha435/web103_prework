import { FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

type CardProps = {
  id: number;
  img_url: string;
  title: string;
  desc: string;
  yt_link: string;
  x_link: string;
  ins_link: string;
  onDelete: (id: number) => void;
};

function Card({
  id,
  img_url,
  title,
  desc,
  yt_link,
  x_link,
  ins_link,
  onDelete,
}: CardProps) {
  const handleDelete = () => {
    onDelete(id);
  };

  return (
    <div className="card">
      <div style={{ display: "flex" }}>
        <h2
          style={{
            color: "rgb(252, 252, 252)",
            textShadow: "5px 5px 5px black",
          }}
        >
          {title}
        </h2>
        <img
          src={img_url}
          style={{
            width: "80px",
            height: "80px",
            objectFit: "contain",
            flexShrink: 0,
          }}
        />{" "}
      </div>
      <div style={{ display: "flex", gap: "5px" }}>
        <a href={ins_link} target="blank">
          <FaInstagram />
        </a>
        <a href={x_link} target="blank">
          <FaTwitter />
        </a>
        <a href={yt_link} target="blank">
          <FaYoutube />
        </a>
        <Link to={`/creators/${id}`}>
          <button>View</button>
        </Link>
        <Link to={`/creators/${id}/edit`}>
          <button>Edit</button>
        </Link>
        <button
          onClick={handleDelete}
          style={{
            background: "crimson",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
      <p style={{ color: "rgb(255, 255, 255)" }}>{desc}</p>
    </div>
  );
}
export default Card;
