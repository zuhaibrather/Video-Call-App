import React, { use } from "react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { useParams } from "react-router-dom";
const Room = () => {
  const { roomId } = useParams();

  const myMeeting = async (element) => {
    const appID = 1195033525;
    const serverSecret = "2be97451c98ddc9fb1513918bbb574d3";
    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomId,
      Date.now().toString(),
      "Guest User"
    );
    const zp = ZegoUIKitPrebuilt.create(kitToken);
    zp.joinRoom({
      container: element,
      scenario: { mode: ZegoUIKitPrebuilt.VideoConference },
    });
  };

  return (
    <div className="room">
      <div ref={myMeeting}></div>
    </div>
  );
};

export default Room;
