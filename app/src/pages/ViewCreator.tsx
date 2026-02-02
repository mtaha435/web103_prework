import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { supabase } from "../client";

type Creator = {
  id: number;
  title: string;
  desc: string;
  img_url: string;
  yt_link: string;
  x_link: string;
  ins_link: string;
};

function ViewCreator() {
  const [creator, setCreator] = useState<Creator>();
  const { id } = useParams<{ id: string }>();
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
  }, [id]);
  if (!creator) {
    return <h1>error no creator found</h1>;
  }
  return (
    <div className="viewCreatorContainer">
      <h1>{creator.title}</h1>
      <h3>{creator.desc}</h3>
      <div className="creatorElements" style={{ display: "flex" }}>
        <img
          src={creator.img_url}
          style={{
            width: "80px",
            height: "80px",
            objectFit: "contain",
            flexShrink: 0,
          }}
        ></img>
        <div style={{ display: "grid" }}>
          <a href={creator.ins_link} target="blank">
            <FaInstagram />
          </a>
          <a href={creator.x_link} target="blank">
            <FaTwitter />
          </a>
          <a href={creator.yt_link} target="blank">
            <FaYoutube />
          </a>
        </div>
      </div>
    </div>
  );
}
export default ViewCreator;
