import "./Title.css";

const Title = ({ title, subTitle }) => {
  return (
    <>
      <h1 className="title">{title}</h1>
      <p className="subTitle">{subTitle}</p>
    </>
  );
};

export default Title;
