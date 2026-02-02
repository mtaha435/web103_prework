import Card from "../components/card";
import { useEffect, useState } from "react";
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

function ShowCreators() {
  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Delete this creator?");
    if (!confirmed) return;

    const { error } = await supabase.from("creators").delete().eq("id", id);

    if (error) {
      console.error(error);
      alert("Failed to delete creator");
      return;
    }
    setCreators((prev) => prev.filter((c) => c.id !== id));
  };
  const [creators, setCreators] = useState<Creator[]>([]);
  useEffect(() => {
    const fetchCreators = async () => {
      const { data } = await supabase.from("creators").select("*");
      if (data) {
        setCreators(data);
      }
    };
    fetchCreators();
  }, []);

  return (
    <div className="showcreatorspage">
      <h1 className="header">
        <span>C</span>
        <span>O</span>
        <span>N</span>
        <span>T</span>
        <span>E</span>
        <span>N</span>
        <span>T</span>
        <br></br>
        <span>C</span>
        <span>R</span>
        <span>E</span>
        <span>A</span>
        <span>T</span>
        <span>O</span>
        <span>R</span>
        <span>S</span>
      </h1>
      {creators.map((creator) => (
        <Card
          key={creator.id}
          id={creator.id}
          img_url={creator.img_url}
          title={creator.title}
          desc={creator.desc}
          yt_link={creator.yt_link}
          x_link={creator.x_link}
          ins_link={creator.ins_link}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}
export default ShowCreators;
