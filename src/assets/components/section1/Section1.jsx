import NavBar from "./NavBar";
import Page1ontent from "./page1Content";

const Section1 = (props) => {


  return (
    <>
      <div className="h-screen w-full">
        <NavBar />
        <Page1ontent users={props.users} />
        
      </div>
    </>
  );
};

export default Section1;
