console.log(("jeg er i fetchurl"))

function fetchAnyUrl(url) {
    console.log("inside fetch url=" + url)
    return  fetch(url).then(response => response.json());
}

function fetchAnyUrlText(url) {
    console.log("inside fetch url=" + url)
    return  fetch(url).then(response => response.text());
}

function actionFetchUrl1(btn) {
    const url = inpUrl.value;
    console.log(url)
    textArea.textContent = url
}

function actionFetchUrl2(btn) {
    const url = inpUrl.value
    console.log(url)
    const jsonOutput = fetchAnyUrl(url)
    textArea.textContent = jsonOutput
    console.log(jsonOutput)
}


async function actionFetchUrlText(btn) {
    const url = inpUrl.value
    console.log(url)
    //const jsonOutput = await fetchAnyUrl(url)
    const jsonOutput = await fetchAnyUrlText(url)
    textArea.textContent = jsonOutput
    console.log(jsonOutput)
}

function getKeysAndValuesFromObj(obj) {
    const keys = Object.keys(obj)
    return keys.map(key => `${key}`)
}


async function actionFetchUrl(btn) {
    const url = inpUrl.value
    console.log(url)
    //const jsonOutput = await fetchAnyUrl(url)
    const jsonOutput = await fetchAnyUrlText(url)
    textArea.textContent = jsonOutput
    console.log(jsonOutput)
}


const inpUrl = document.getElementById("inpUrl")
const textArea = document.getElementById("txt")
const pbFetch = document.getElementById("pbFetchUrl")
pbFetch.addEventListener('click', actionFetchUrl)
