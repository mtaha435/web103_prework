import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../client";

type CreatorForm = {
  title: string;
  desc: string;
  img_url: string;
  yt_link: string;
  x_link: string;
  ins_link: string;
};

function AddCreator() {
  const [formData, setFormData] = useState<CreatorForm>({
    title: "",
    desc: "",
    img_url: "",
    yt_link: "",
    x_link: "",
    ins_link: "",
  });
  const navigate = useNavigate();

  const handleChange = (
    element: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [element.target.name]: element.target.value,
    });
  };
  const handleSubmit = async (element: React.FormEvent) => {
    element.preventDefault();
    const { error } = await supabase.from("creators").insert([formData]);
    if (error) {
      return;
    }
    navigate("/");
  };

  return (
    <div className="addcreatorpage">
      <h1>Add Creator</h1>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px" }}>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Creator name"
          required
        />

        <textarea
          name="desc"
          value={formData.desc}
          onChange={handleChange}
          placeholder="Description"
          required
        />

        <input
          name="img_url"
          value={formData.img_url}
          onChange={handleChange}
          placeholder="Image URL"
          required
        />

        <input
          name="ins_link"
          value={formData.ins_link}
          onChange={handleChange}
          placeholder="Instagram link"
        />

        <input
          name="x_link"
          value={formData.x_link}
          onChange={handleChange}
          placeholder="X (Twitter) link"
        />

        <input
          name="yt_link"
          value={formData.yt_link}
          onChange={handleChange}
          placeholder="YouTube link"
        />

        <button type="submit">Add Creator</button>
      </form>
    </div>
  );
}
export default AddCreator;
