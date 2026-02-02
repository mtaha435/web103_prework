import { useState, useEffect } from "react";
import { supabase } from "../client";
import { useParams, useNavigate } from "react-router-dom";

type Creator = {
  id: number;
  title: string;
  desc: string;
  img_url: string;
  yt_link: string;
  x_link: string;
  ins_link: string;
};

function EditCreator() {
  const [creator, setCreator] = useState<Creator | undefined>();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) {
      return;
    }
    const fetchCreator = async () => {
      const { data } = await supabase
        .from("creators")
        .select("*")
        .eq("id", id)
        .single();
      if (data) {
        setCreator(data);
      }
    };
    fetchCreator();
  }, []);

  const handleChange = (
    element: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (!creator) {
      return;
    }
    setCreator({ ...creator, [element.target.name]: element.target.value });
  };

  const handleSubmit = async (element: React.FormEvent) => {
    element.preventDefault();
    if (!creator) {
      return;
    }
    await supabase
      .from("creators")
      .update({
        title: creator.title,
        desc: creator.desc,
        img_url: creator.img_url,
        yt_link: creator.yt_link,
        x_link: creator.x_link,
        ins_link: creator.ins_link,
      })
      .eq("id", id);
    navigate(`/creators/${id}`);
  };
  if (!creator) {
    return;
  }
  return (
    <div className="editcreatorpage">
      <h1>Edit Creator</h1>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px" }}>
        <input
          name="title"
          value={creator.title}
          onChange={handleChange}
          placeholder="Title"
          required
        />
        <textarea
          name="desc"
          value={creator.desc}
          onChange={handleChange}
          placeholder="Description"
          required
        />
        <input
          name="img_url"
          value={creator.img_url}
          onChange={handleChange}
          placeholder="Image URL"
          required
        />
        <input
          name="ins_link"
          value={creator.ins_link}
          onChange={handleChange}
          placeholder="Instagram link"
        />
        <input
          name="x_link"
          value={creator.x_link}
          onChange={handleChange}
          placeholder="X (Twitter) link"
        />
        <input
          name="yt_link"
          value={creator.yt_link}
          onChange={handleChange}
          placeholder="YouTube link"
        />
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}
export default EditCreator;
