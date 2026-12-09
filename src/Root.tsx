import { Composition } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { SecurityScene } from "./SecurityScene";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="HelloWorld"
      component={HelloWorld}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="SecurityScene"
      component={SecurityScene}
      durationInFrames={360}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
