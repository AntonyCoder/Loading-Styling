import News from "./components/News/news";

const container = document.querySelector('#root');
const news = new News(container);

window.addEventListener('load', async () => {
    try {
        if ('serviceWorker' in navigator) {
            await navigator.serviceWorker.register('/service-worker.js');
            console.log('sw registered');
        }
    } catch (err) {
        console.log(err)
    }
})