import MainPage from "~/components/Page/MainPage";
import SuperLoserList from "~/components/NFL/SuperLoserList";
import SuperMenList from "~/components/NFL/ManyMenList";
import Canvas2 from "~/components/NFL/SuperLoserChart2";

const SuperLosers = () => {
  return (
    <MainPage
      title="NFL - Sports Mega World"
      description="NFL SportsMegaWorld"
      favicon="/nflfavicon.ico"
      pageMode="NFL"
      underPageMode="NFL_Super_Losers"
    >
      {/* <Canvas2 /> */}
      <SuperLoserList />
    </MainPage>
  );
};

export default SuperLosers;
