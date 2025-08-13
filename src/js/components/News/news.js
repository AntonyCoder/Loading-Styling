import './news.css';

export default class News {
    constructor(container) {
        if (!(container instanceof HTMLElement)) {
            throw new Error('Это не является HTML элементом');
        }

        this.container = container;
        this._renderNewsBlock();
        this._loadData()
    }

    async _loadData() {

        this.newsList.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            this.newsList.appendChild(this._renderNewsItem());
        }

        try {
            const API = 'https://server-for-loading-styling.onrender.com'
            const response = await fetch(`${API}/api/data`);
            const data = await response.json();

            this.newsList.innerHTML = '';
            for (let i = 0; i < 3; i++) {
                this.newsList.appendChild(this._renderNewsItem(data));
            }
        } catch (err) {
            console.error(err);
            this.newsList.innerHTML = '<div class="error">Ошибка загрузки новостей</div>';
        }
    }

    //Отрисовка блока новостей
    _renderNewsBlock() {
        const newsBlock = document.createElement('div');
        newsBlock.classList.add('news-block');

        const newsHeader = document.createElement('div');
        newsHeader.classList.add('news-header');

        const newsTitle = document.createElement('h2');
        newsTitle.classList.add('news-title');
        newsTitle.textContent = 'Новости мира кино';

        const newsUpdateButton = document.createElement('button');
        newsUpdateButton.classList.add('news-update-button');
        newsUpdateButton.textContent = 'Обновить';

        newsHeader.append(newsTitle, newsUpdateButton);

        this.newsList = document.createElement('div');
        this.newsList.classList.add('news-list');

        for (let i = 0; i < 3; i++) {
            this.newsList.appendChild(this._renderNewsItem());
        }

        newsBlock.append(newsHeader, this.newsList);

        this.container.appendChild(newsBlock)
    }

    //Отрисовка новости
    _renderNewsItem(data = null) {
        const newsItem = document.createElement('div');
        newsItem.classList.add('news-item');

        const newsItemTitle = document.createElement('div');
        newsItemTitle.classList.add('news-item-title');

        const itemInfoWrapper = document.createElement('div');
        itemInfoWrapper.classList.add('item-info-wrapper');

        const itemImage = document.createElement('div');
        itemImage.classList.add('item-image');

        const itemTextWrapper = document.createElement('div');
        itemTextWrapper.classList.add('item-text-wrapper');

        const itemTextFirst = document.createElement('div');
        itemTextFirst.classList.add('item-text_first');

        const itemTextSecond = document.createElement('div');
        itemTextSecond.classList.add('item-text_second');

        if (data) {
            newsItemTitle.textContent = data.title;
            itemTextFirst.textContent = data.firstText;
            itemTextSecond.textContent = data.secondText;
        } else {
            newsItemTitle.classList.add('skeleton');
            itemTextWrapper.classList.add('skeleton');
        }

        itemTextWrapper.append(itemTextFirst, itemTextSecond);

        itemInfoWrapper.append(itemImage, itemTextWrapper);

        newsItem.append(newsItemTitle, itemInfoWrapper);

        return newsItem;
    }
}