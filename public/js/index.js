import dom from "./dom.js";

const init = () => {
    dom.map();
    appendEventListener();
}

const appendEventListener = () => {

    dom.elements.newRoomForm.addEventListener("submit", async evt => {

        evt.preventDefault();

        const roomName = document.querySelector("#roomName").value;
        const creatorName = document.querySelector("#creatorName").value;
        const creatorPW = document.querySelector("#creatorPW").value;

        console.log(roomName, creatorName, creatorPW);

        if (!roomName || !creatorName || !creatorPW) return;

        const response = await fetch('api/rooms/new',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    roomName: roomName,
                    creatorName: creatorName,
                    creatorPW: creatorPW,
                })
            }
        )
        if (response.ok) {
            const data = await response.json();
            const roomId = data.roomId;

            window.location.replace(`/api/rooms/${roomId}`);
        }
    })
}

init();

