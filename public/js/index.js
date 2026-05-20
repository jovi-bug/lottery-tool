import dom from "./dom.js";

const init = () => {
    dom.map();
    appendEventListener();
}

const appendEventListener = () => {

    dom.elements.newRoomForm.addEventListener("submit", async evt => {

        evt.preventDefault();

        const name = document.querySelector("#name").value;
        console.log("name: ",name);

        const creatorName = document.querySelector("#creatorName").value;
        console.log("creatorName: ",creatorName);

        if (!name || !creatorName) return;

        const response = await fetch('api/rooms/new',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    creatorName: creatorName,
                })
            }
        )
        const data = await response.json();
        console.log(data);
    })
}

init();

