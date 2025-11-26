import RightCardContent from "./RightCardContent";

const RightCard = (props) => {

     
  return (
    <>
      <div className="h-full  shrink-0 w-65 px-3 py-3 rounded-4xl overflow-hidden relative">
        <img
          className="h-full w-full object-cover rounded-2xl"
          src={props.img}
          alt=""
        />
       <RightCardContent id={props.id} tag={props.tag}/>
      </div>
    </>
  );
};

export default RightCard;
